#!/usr/bin/env python3

import requests
import sys
import json
import time
from datetime import datetime
from pathlib import Path

class KarthikeyaAPITester:
    def __init__(self, base_url="https://karthikeya-pharma.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        self.session = requests.Session()
        
    def log_result(self, test_name, success, response_data=None, error_msg=None):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name} - PASSED")
        else:
            self.failed_tests.append({
                'test': test_name,
                'error': error_msg,
                'response': response_data
            })
            print(f"❌ {test_name} - FAILED: {error_msg}")
    
    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = self.session.get(f"{self.api_url}/")
            if response.status_code == 200:
                data = response.json()
                if "Karthikeya Medical Agencies API" in data.get('message', ''):
                    self.log_result("API Root", True)
                    return True
                else:
                    self.log_result("API Root", False, data, "Unexpected message content")
            else:
                self.log_result("API Root", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("API Root", False, None, str(e))
        return False
    
    def test_get_categories(self):
        """Test GET /api/categories"""
        try:
            response = self.session.get(f"{self.api_url}/categories")
            if response.status_code == 200:
                categories = response.json()
                if isinstance(categories, list) and len(categories) > 0:
                    # Check if categories have required fields
                    sample_cat = categories[0]
                    required_fields = ['id', 'name', 'icon', 'description']
                    if all(field in sample_cat for field in required_fields):
                        self.log_result("GET Categories", True, f"Found {len(categories)} categories")
                        return categories
                    else:
                        self.log_result("GET Categories", False, sample_cat, "Missing required fields")
                else:
                    self.log_result("GET Categories", False, categories, "Empty or invalid categories list")
            else:
                self.log_result("GET Categories", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("GET Categories", False, None, str(e))
        return []
    
    def test_get_brands(self):
        """Test GET /api/brands"""
        try:
            response = self.session.get(f"{self.api_url}/brands")
            if response.status_code == 200:
                brands = response.json()
                if isinstance(brands, list) and len(brands) > 0:
                    sample_brand = brands[0]
                    required_fields = ['id', 'name', 'description']
                    if all(field in sample_brand for field in required_fields):
                        self.log_result("GET Brands", True, f"Found {len(brands)} brands")
                        return brands
                    else:
                        self.log_result("GET Brands", False, sample_brand, "Missing required fields")
                else:
                    self.log_result("GET Brands", False, brands, "Empty or invalid brands list")
            else:
                self.log_result("GET Brands", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("GET Brands", False, None, str(e))
        return []
    
    def test_brands_search(self):
        """Test GET /api/brands with search parameter"""
        try:
            response = self.session.get(f"{self.api_url}/brands?search=Cipla")
            if response.status_code == 200:
                brands = response.json()
                if isinstance(brands, list):
                    self.log_result("Brands Search", True, f"Search returned {len(brands)} results")
                    return True
                else:
                    self.log_result("Brands Search", False, brands, "Invalid response format")
            else:
                self.log_result("Brands Search", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("Brands Search", False, None, str(e))
        return False
    
    def test_get_brand_by_id(self, brand_id):
        """Test GET /api/brands/{brand_id}"""
        try:
            response = self.session.get(f"{self.api_url}/brands/{brand_id}")
            if response.status_code == 200:
                brand = response.json()
                required_fields = ['id', 'name', 'description']
                if all(field in brand for field in required_fields):
                    self.log_result("GET Brand by ID", True, f"Retrieved brand: {brand['name']}")
                    return True
                else:
                    self.log_result("GET Brand by ID", False, brand, "Missing required fields")
            else:
                self.log_result("GET Brand by ID", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("GET Brand by ID", False, None, str(e))
        return False
    
    def test_get_products(self):
        """Test GET /api/products"""
        try:
            response = self.session.get(f"{self.api_url}/products")
            if response.status_code == 200:
                products = response.json()
                if isinstance(products, list) and len(products) > 0:
                    sample_product = products[0]
                    required_fields = ['id', 'name', 'composition', 'category_id', 'brand_id', 'packing']
                    if all(field in sample_product for field in required_fields):
                        self.log_result("GET Products", True, f"Found {len(products)} products")
                        return products
                    else:
                        self.log_result("GET Products", False, sample_product, "Missing required fields")
                else:
                    self.log_result("GET Products", False, products, "Empty or invalid products list")
            else:
                self.log_result("GET Products", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("GET Products", False, None, str(e))
        return []
    
    def test_products_with_filters(self, category_id=None, brand_id=None):
        """Test GET /api/products with filters"""
        params = {}
        if category_id:
            params['category_id'] = category_id
        if brand_id:
            params['brand_id'] = brand_id
        params['search'] = 'tablet'
        
        try:
            response = self.session.get(f"{self.api_url}/products", params=params)
            if response.status_code == 200:
                products = response.json()
                if isinstance(products, list):
                    self.log_result("Products with Filters", True, f"Filtered search returned {len(products)} results")
                    return True
                else:
                    self.log_result("Products with Filters", False, products, "Invalid response format")
            else:
                self.log_result("Products with Filters", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("Products with Filters", False, None, str(e))
        return False
    
    def test_get_product_by_id(self, product_id):
        """Test GET /api/products/{product_id}"""
        try:
            response = self.session.get(f"{self.api_url}/products/{product_id}")
            if response.status_code == 200:
                product = response.json()
                required_fields = ['id', 'name', 'composition', 'category_id', 'brand_id']
                if all(field in product for field in required_fields):
                    self.log_result("GET Product by ID", True, f"Retrieved product: {product['name']}")
                    return True
                else:
                    self.log_result("GET Product by ID", False, product, "Missing required fields")
            else:
                self.log_result("GET Product by ID", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("GET Product by ID", False, None, str(e))
        return False
    
    def test_create_enquiry_basic(self):
        """Test POST /api/enquiries without file"""
        enquiry_data = {
            'business_name': 'Test Medical Store',
            'contact_person': 'John Doe',
            'phone': '+919876543210',
            'email': 'test@example.com',
            'city': 'Hyderabad',
            'state': 'Telangana',
            'business_type': 'retailer',
            'message': 'Test enquiry for bulk medicines',
            'honeypot': ''
        }
        
        try:
            response = self.session.post(f"{self.api_url}/enquiries", data=enquiry_data)
            if response.status_code == 200:
                enquiry = response.json()
                if 'id' in enquiry and enquiry['business_name'] == enquiry_data['business_name']:
                    self.log_result("Create Enquiry (Basic)", True, f"Created enquiry ID: {enquiry['id'][:8]}")
                    return enquiry['id']
                else:
                    self.log_result("Create Enquiry (Basic)", False, enquiry, "Invalid response data")
            else:
                self.log_result("Create Enquiry (Basic)", False, None, f"Status code: {response.status_code}")
        except Exception as e:
            self.log_result("Create Enquiry (Basic)", False, None, str(e))
        return None
    
    def test_honeypot_protection(self):
        """Test honeypot protection in enquiry form"""
        enquiry_data = {
            'business_name': 'Spam Store',
            'contact_person': 'Spam Bot',
            'phone': '+919876543210',
            'email': 'spam@example.com',
            'city': 'Spam City',
            'state': 'Spam State',
            'business_type': 'retailer',
            'message': 'Spam message',
            'honeypot': 'spam_value'  # This should trigger honeypot protection
        }
        
        try:
            response = self.session.post(f"{self.api_url}/enquiries", data=enquiry_data)
            if response.status_code == 400:
                self.log_result("Honeypot Protection", True, "Honeypot correctly blocked spam submission")
                return True
            else:
                self.log_result("Honeypot Protection", False, None, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("Honeypot Protection", False, None, str(e))
        return False
    
    def test_rate_limiting(self):
        """Test rate limiting on enquiry endpoint"""
        enquiry_data = {
            'business_name': 'Rate Test Store',
            'contact_person': 'Rate Tester',
            'phone': '+919876543210',
            'email': 'ratetest@example.com',
            'city': 'Test City',
            'state': 'Test State',
            'business_type': 'retailer',
            'message': 'Rate limit test',
            'honeypot': ''
        }
        
        # Try to submit 6 enquiries rapidly (limit is 5 per hour)
        success_count = 0
        rate_limited = False
        
        for i in range(6):
            try:
                response = self.session.post(f"{self.api_url}/enquiries", data=enquiry_data)
                if response.status_code == 200:
                    success_count += 1
                elif response.status_code == 429:
                    rate_limited = True
                    break
                time.sleep(0.1)  # Small delay between requests
            except Exception as e:
                break
        
        if rate_limited and success_count <= 5:
            self.log_result("Rate Limiting", True, f"Rate limit triggered after {success_count} requests")
            return True
        else:
            self.log_result("Rate Limiting", False, None, f"Rate limiting not working. Success count: {success_count}")
        return False
    
    def test_file_upload_directory(self):
        """Test if uploads directory exists and is accessible"""
        try:
            # Check if uploads directory exists
            uploads_dir = Path("/app/backend/uploads")
            if uploads_dir.exists() and uploads_dir.is_dir():
                self.log_result("Uploads Directory", True, "Directory exists and is accessible")
                return True
            else:
                self.log_result("Uploads Directory", False, None, "Directory does not exist")
        except Exception as e:
            self.log_result("Uploads Directory", False, None, str(e))
        return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🧪 Starting Karthikeya Medical Agencies API Tests")
        print("=" * 60)
        
        # Test API connectivity
        if not self.test_api_root():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Test categories
        categories = self.test_get_categories()
        
        # Test brands
        brands = self.test_get_brands()
        self.test_brands_search()
        
        # Test individual brand if brands exist
        if brands:
            self.test_get_brand_by_id(brands[0]['id'])
        
        # Test products
        products = self.test_get_products()
        
        # Test product filters
        if categories and brands:
            self.test_products_with_filters(categories[0]['id'], brands[0]['id'])
        
        # Test individual product if products exist
        if products:
            self.test_get_product_by_id(products[0]['id'])
        
        # Test enquiry functionality
        self.test_create_enquiry_basic()
        self.test_honeypot_protection()
        
        # Test rate limiting (this might affect other tests, so run last)
        self.test_rate_limiting()
        
        # Test file upload directory
        self.test_file_upload_directory()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.failed_tests:
            print("\n❌ Failed Tests:")
            for failed in self.failed_tests:
                print(f"  - {failed['test']}: {failed['error']}")
        
        return self.tests_passed == self.tests_run

def main():
    tester = KarthikeyaAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())