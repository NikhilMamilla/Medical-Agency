from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Form, Request
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import aiofiles
from collections import defaultdict
import time

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create uploads directory
UPLOADS_DIR = ROOT_DIR / 'uploads'
UPLOADS_DIR.mkdir(exist_ok=True)

# Rate limiting storage
rate_limit_storage = defaultdict(list)

# Create the main app
app = FastAPI()

# Create a router with /api prefix
api_router = APIRouter(prefix="/api")

# Models
class Category(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    icon: str
    description: str
    image_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Brand(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    logo_url: Optional[str] = None
    description: str
    established_year: Optional[int] = None
    website: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    composition: str
    category_id: str
    brand_id: str
    packing: str
    description: str
    image_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Enquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    business_name: str
    contact_person: str
    phone: str
    email: EmailStr
    city: str
    state: str
    business_type: str
    message: str
    product_list_url: Optional[str] = None
    status: str = "new"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EnquiryCreate(BaseModel):
    business_name: str
    contact_person: str
    phone: str
    email: EmailStr
    city: str
    state: str
    business_type: str
    message: str
    honeypot: Optional[str] = None

# Rate limiting helper
def check_rate_limit(ip: str, max_requests: int = 5, window: int = 3600) -> bool:
    current_time = time.time()
    rate_limit_storage[ip] = [req_time for req_time in rate_limit_storage[ip] if current_time - req_time < window]
    
    if len(rate_limit_storage[ip]) >= max_requests:
        return False
    
    rate_limit_storage[ip].append(current_time)
    return True

# Routes
@api_router.get("/")
async def root():
    return {"message": "Karthikeya Medical Agencies API"}

# Categories
@api_router.get("/categories", response_model=List[Category])
async def get_categories():
    categories = await db.categories.find({}, {"_id": 0}).to_list(100)
    for cat in categories:
        if isinstance(cat.get('created_at'), str):
            cat['created_at'] = datetime.fromisoformat(cat['created_at'])
    return categories

# Brands
@api_router.get("/brands", response_model=List[Brand])
async def get_brands(search: Optional[str] = None):
    query = {}
    if search:
        query["name"] = {"$regex": search, "$options": "i"}
    
    brands = await db.brands.find(query, {"_id": 0}).sort("name", 1).to_list(200)
    for brand in brands:
        if isinstance(brand.get('created_at'), str):
            brand['created_at'] = datetime.fromisoformat(brand['created_at'])
    return brands

@api_router.get("/brands/{brand_id}", response_model=Brand)
async def get_brand(brand_id: str):
    brand = await db.brands.find_one({"id": brand_id}, {"_id": 0})
    if not brand:
        raise HTTPException(status_code=404, detail="Brand not found")
    if isinstance(brand.get('created_at'), str):
        brand['created_at'] = datetime.fromisoformat(brand['created_at'])
    return brand

# Products
@api_router.get("/products", response_model=List[Product])
async def get_products(
    search: Optional[str] = None,
    category_id: Optional[str] = None,
    brand_id: Optional[str] = None,
    limit: int = 50,
    skip: int = 0
):
    query = {}
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"composition": {"$regex": search, "$options": "i"}}
        ]
    if category_id:
        query["category_id"] = category_id
    if brand_id:
        query["brand_id"] = brand_id
    
    products = await db.products.find(query, {"_id": 0}).sort("name", 1).skip(skip).limit(limit).to_list(limit)
    for product in products:
        if isinstance(product.get('created_at'), str):
            product['created_at'] = datetime.fromisoformat(product['created_at'])
    return products

@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    product = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if isinstance(product.get('created_at'), str):
        product['created_at'] = datetime.fromisoformat(product['created_at'])
    return product

# Enquiries
@api_router.post("/enquiries", response_model=Enquiry)
async def create_enquiry(
    request: Request,
    business_name: str = Form(...),
    contact_person: str = Form(...),
    phone: str = Form(...),
    email: str = Form(...),
    city: str = Form(...),
    state: str = Form(...),
    business_type: str = Form(...),
    message: str = Form(...),
    honeypot: str = Form(""),
    product_list: Optional[UploadFile] = File(None)
):
    # Honeypot check
    if honeypot:
        raise HTTPException(status_code=400, detail="Invalid submission")
    
    # Rate limiting
    client_ip = request.client.host
    if not check_rate_limit(client_ip):
        raise HTTPException(status_code=429, detail="Too many requests. Please try again later.")
    
    # Handle file upload
    product_list_url = None
    if product_list and product_list.filename:
        file_extension = Path(product_list.filename).suffix.lower()
        allowed_extensions = [".pdf", ".jpg", ".jpeg", ".png", ".xls", ".xlsx"]
        
        if file_extension not in allowed_extensions:
            raise HTTPException(status_code=400, detail="Invalid file type")
        
        file_id = str(uuid.uuid4())
        file_name = f"{file_id}{file_extension}"
        file_path = UPLOADS_DIR / file_name
        
        async with aiofiles.open(file_path, 'wb') as f:
            content = await product_list.read()
            await f.write(content)
        
        product_list_url = f"/uploads/{file_name}"
    
    # Create enquiry
    enquiry_data = {
        "business_name": business_name,
        "contact_person": contact_person,
        "phone": phone,
        "email": email,
        "city": city,
        "state": state,
        "business_type": business_type,
        "message": message,
        "product_list_url": product_list_url
    }
    
    enquiry_obj = Enquiry(**enquiry_data)
    doc = enquiry_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.enquiries.insert_one(doc)
    return enquiry_obj

# Mount uploads directory
app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()