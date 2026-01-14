import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timezone
import uuid
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def seed_database():
    print("Seeding database...")
    
    # Clear existing data
    await db.categories.delete_many({})
    await db.brands.delete_many({})
    await db.products.delete_many({})
    
    # Categories
    categories = [
        {"id": "cat-1", "name": "Tablets", "icon": "Pill", "description": "Oral solid dosage forms", "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "cat-2", "name": "Syrups", "icon": "Droplet", "description": "Liquid oral medications", "image_url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "cat-3", "name": "Injections", "icon": "Syringe", "description": "Injectable medications", "image_url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "cat-4", "name": "Ointments", "icon": "Droplets", "description": "Topical applications", "image_url": "https://images.unsplash.com/photo-1556228578-dd6c8a05d97d?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "cat-5", "name": "Capsules", "icon": "Pill", "description": "Encapsulated medications", "image_url": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "cat-6", "name": "Drops", "icon": "Droplet", "description": "Eye, ear, and nasal drops", "image_url": "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
    ]
    await db.categories.insert_many(categories)
    print(f"Inserted {len(categories)} categories")
    
    # Brands
    brands = [
        {"id": "brand-1", "name": "Cipla", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Cipla", "description": "Leading pharmaceutical company with global presence", "established_year": 1935, "website": "https://www.cipla.com", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "brand-2", "name": "Alkem Laboratories", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Alkem", "description": "Trusted pharmaceutical manufacturer in India", "established_year": 1973, "website": "https://www.alkem.com", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "brand-3", "name": "Orlyford", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Orlyford", "description": "Specialized generic medicine manufacturer", "established_year": 2005, "website": None, "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "brand-4", "name": "Leeford", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Leeford", "description": "Quality healthcare products provider", "established_year": 1992, "website": "https://www.leeford.in", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "brand-5", "name": "Aarotax Pharmaceuticals", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Aarotax", "description": "Innovative pharmaceutical solutions", "established_year": 2010, "website": None, "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": "brand-6", "name": "Biochem", "logo_url": "https://via.placeholder.com/150x80/0e7490/ffffff?text=Biochem", "description": "Pharmaceutical and biological products", "established_year": 1984, "website": None, "created_at": datetime.now(timezone.utc).isoformat()},
    ]
    await db.brands.insert_many(brands)
    print(f"Inserted {len(brands)} brands")
    
    # Products
    products = [
        {"id": str(uuid.uuid4()), "name": "Amoxicillin 500mg", "composition": "Amoxicillin Trihydrate", "category_id": "cat-1", "brand_id": "brand-1", "packing": "10x10 Tablets", "description": "Broad-spectrum antibiotic for bacterial infections", "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Paracetamol 650mg", "composition": "Paracetamol", "category_id": "cat-1", "brand_id": "brand-2", "packing": "10x15 Tablets", "description": "Fever and pain reliever", "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Cough Syrup 100ml", "composition": "Dextromethorphan Hydrobromide", "category_id": "cat-2", "brand_id": "brand-3", "packing": "100ml Bottle", "description": "Relief from dry cough", "image_url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Multivitamin Syrup", "composition": "Vitamins A, B, C, D, E", "category_id": "cat-2", "brand_id": "brand-4", "packing": "200ml Bottle", "description": "Complete multivitamin supplement", "image_url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Insulin 100IU", "composition": "Human Insulin", "category_id": "cat-3", "brand_id": "brand-1", "packing": "10ml Vial", "description": "Diabetes management injection", "image_url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Vitamin B12 Injection", "composition": "Methylcobalamin", "category_id": "cat-3", "brand_id": "brand-5", "packing": "5x1ml Ampoule", "description": "Vitamin B12 deficiency treatment", "image_url": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Pain Relief Gel", "composition": "Diclofenac Sodium", "category_id": "cat-4", "brand_id": "brand-6", "packing": "30g Tube", "description": "Topical pain relief for joints and muscles", "image_url": "https://images.unsplash.com/photo-1556228578-dd6c8a05d97d?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Antiseptic Cream", "composition": "Chlorhexidine Gluconate", "category_id": "cat-4", "brand_id": "brand-2", "packing": "50g Tube", "description": "Prevents infection in minor cuts and wounds", "image_url": "https://images.unsplash.com/photo-1556228578-dd6c8a05d97d?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Omeprazole 20mg", "composition": "Omeprazole", "category_id": "cat-5", "brand_id": "brand-1", "packing": "10x10 Capsules", "description": "Treats stomach acid and ulcers", "image_url": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Vitamin E Capsules", "composition": "Tocopherol", "category_id": "cat-5", "brand_id": "brand-4", "packing": "10x10 Capsules", "description": "Antioxidant supplement", "image_url": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Eye Drops 10ml", "composition": "Timolol Maleate", "category_id": "cat-6", "brand_id": "brand-3", "packing": "10ml Bottle", "description": "Treats glaucoma and eye pressure", "image_url": "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Nasal Drops", "composition": "Xylometazoline", "category_id": "cat-6", "brand_id": "brand-6", "packing": "15ml Bottle", "description": "Relieves nasal congestion", "image_url": "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Azithromycin 500mg", "composition": "Azithromycin", "category_id": "cat-1", "brand_id": "brand-2", "packing": "3 Tablets", "description": "Antibiotic for respiratory infections", "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Cetirizine 10mg", "composition": "Cetirizine Hydrochloride", "category_id": "cat-1", "brand_id": "brand-5", "packing": "10x10 Tablets", "description": "Antihistamine for allergies", "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
        {"id": str(uuid.uuid4()), "name": "Antacid Syrup 200ml", "composition": "Aluminium Hydroxide + Magnesium Hydroxide", "category_id": "cat-2", "brand_id": "brand-1", "packing": "200ml Bottle", "description": "Relief from acidity and heartburn", "image_url": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400", "created_at": datetime.now(timezone.utc).isoformat()},
    ]
    await db.products.insert_many(products)
    print(f"Inserted {len(products)} products")
    
    print("Database seeding completed successfully!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())