import urllib.request
import json

# Test trials endpoint
try:
    r = urllib.request.urlopen('http://localhost:8000/trials/')
    d = json.loads(r.read().decode())
    print(f"Trials Source: {d['source']}")
    print(f"Trials Count: {len(d['trials'])}")
    if d['trials']:
        first = d['trials'][0]
        print(f"First trial ID: {first['id']}")
        raw = first.get('raw_data', {})
        print(f"First trial threat_score: {raw.get('threat_score', 'N/A')}")
except Exception as e:
    print(f"Trials ERROR: {e}")

# Test insights endpoint
try:
    r = urllib.request.urlopen('http://localhost:8000/insights/SYN-001')
    d = json.loads(r.read().decode())
    print(f"\nInsight Tier: {d['tier_used']}")
    print(f"Summary: {d['content'].get('executive_summary', 'N/A')[:80]}...")
except Exception as e:
    print(f"Insights ERROR: {e}")
