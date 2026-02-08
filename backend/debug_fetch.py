import httpx
import asyncio
import json

async def test_fetch():
    url = "https://clinicaltrials.gov/api/v2/studies"
    params = {
        "query.term": "cancer",
        "pageSize": 5,
        "format": "json"
    }
    
    print(f"Fetching from {url}...")
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        "Accept": "application/json"
    }
    try:
        async with httpx.AsyncClient(timeout=15.0, follow_redirects=True) as client:
            response = await client.get(url, params=params, headers=headers)
            print(f"Status Code: {response.status_code}")
            
            if response.status_code == 200:
                data = response.json()
                print("Keys in response:", data.keys())
                
                studies = data.get('studies', [])
                print(f"Number of studies: {len(studies)}")
                
                if studies:
                    first_study = studies[0]
                    print("Structure of first study:")
                    print(json.dumps(first_study, indent=2)[:500] + "...") # Print first 500 chars
            else:
                print("Error response:", response.text)
    except Exception as e:
        print(f"Exception: {e}")

if __name__ == "__main__":
    asyncio.run(test_fetch())
