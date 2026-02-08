import urllib.request
import json

def test_fetch():
    url = "https://clinicaltrials.gov/api/v2/studies?query.term=cancer&pageSize=5&format=json"
    print(f"Fetching from {url}...")
    
    req = urllib.request.Request(
        url, 
        data=None, 
        headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    )
    
    try:
        with urllib.request.urlopen(req) as response:
            print(f"Status Code: {response.getcode()}")
            data = json.loads(response.read().decode('utf-8'))
            print("Keys in response:", data.keys())
            studies = data.get('studies', [])
            print(f"Number of studies: {len(studies)}")
            
    except urllib.error.HTTPError as e:
        print(f"HTTPError: {e.code} - {e.reason}")
    except Exception as e:
        print(f"Exception: {e}")

if __name__ == "__main__":
    test_fetch()
