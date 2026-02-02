import requests
import sys
import json
from datetime import datetime

class BusinessConsultantAPITester:
    def __init__(self, base_url="https://abc-consult.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if endpoint else self.base_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    'test': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'test': name,
                'error': str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_create_inquiry(self):
        """Test creating a contact inquiry"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "+91 98765 43210",
            "message": "This is a test inquiry for API testing"
        }
        success, response = self.run_test("Create Inquiry", "POST", "inquiries", 200, test_data)
        return success, response.get('id') if success else None

    def test_get_inquiries(self):
        """Test getting all inquiries"""
        return self.run_test("Get Inquiries", "GET", "inquiries", 200)

    def test_create_review(self):
        """Test creating a review"""
        test_data = {
            "name": "Test Reviewer",
            "rating": 5,
            "comment": "Excellent service! Very professional and helpful."
        }
        success, response = self.run_test("Create Review", "POST", "reviews", 200, test_data)
        return success, response.get('id') if success else None

    def test_get_reviews_approved_only(self):
        """Test getting approved reviews only"""
        return self.run_test("Get Approved Reviews", "GET", "reviews?approved_only=true", 200)

    def test_get_all_reviews(self):
        """Test getting all reviews (including unapproved)"""
        return self.run_test("Get All Reviews", "GET", "reviews?approved_only=false", 200)

    def test_admin_login_valid(self):
        """Test admin login with valid password"""
        test_data = {"password": "aashish2024"}
        return self.run_test("Admin Login (Valid)", "POST", "admin/login", 200, test_data)

    def test_admin_login_invalid(self):
        """Test admin login with invalid password"""
        test_data = {"password": "wrongpassword"}
        return self.run_test("Admin Login (Invalid)", "POST", "admin/login", 401, test_data)

    def test_admin_stats(self):
        """Test admin stats endpoint"""
        return self.run_test("Admin Stats", "GET", "admin/stats", 200)

    def test_update_inquiry(self, inquiry_id):
        """Test updating an inquiry"""
        if not inquiry_id:
            print("⚠️  Skipping inquiry update test - no inquiry ID available")
            return False, {}
        
        test_data = {"is_read": True}
        return self.run_test(f"Update Inquiry {inquiry_id}", "PATCH", f"inquiries/{inquiry_id}", 200, test_data)

    def test_update_review(self, review_id):
        """Test updating a review (approve it)"""
        if not review_id:
            print("⚠️  Skipping review update test - no review ID available")
            return False, {}
        
        test_data = {"is_approved": True}
        return self.run_test(f"Update Review {review_id}", "PATCH", f"reviews/{review_id}", 200, test_data)

    def test_delete_inquiry(self, inquiry_id):
        """Test deleting an inquiry"""
        if not inquiry_id:
            print("⚠️  Skipping inquiry delete test - no inquiry ID available")
            return False, {}
        
        return self.run_test(f"Delete Inquiry {inquiry_id}", "DELETE", f"inquiries/{inquiry_id}", 200)

    def test_delete_review(self, review_id):
        """Test deleting a review"""
        if not review_id:
            print("⚠️  Skipping review delete test - no review ID available")
            return False, {}
        
        return self.run_test(f"Delete Review {review_id}", "DELETE", f"reviews/{review_id}", 200)

def main():
    print("🚀 Starting Business Consultant API Tests")
    print("=" * 50)
    
    tester = BusinessConsultantAPITester()
    
    # Test basic endpoints
    tester.test_root_endpoint()
    tester.test_admin_stats()
    
    # Test authentication
    tester.test_admin_login_valid()
    tester.test_admin_login_invalid()
    
    # Test inquiry workflow
    success, inquiry_id = tester.test_create_inquiry()
    tester.test_get_inquiries()
    if inquiry_id:
        tester.test_update_inquiry(inquiry_id)
        # Don't delete immediately to keep for admin testing
    
    # Test review workflow
    success, review_id = tester.test_create_review()
    tester.test_get_reviews_approved_only()
    tester.test_get_all_reviews()
    if review_id:
        tester.test_update_review(review_id)
        # Don't delete immediately to keep for admin testing
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure.get('test', 'Unknown')}: {failure}")
    
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())