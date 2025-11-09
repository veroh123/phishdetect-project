from urllib.parse import urlparse
import re

def extract_features(url):
    features = []
    parsed = urlparse(url)
    hostname = parsed.netloc
    path = parsed.path

    features.append(len(url))                          # 1. URL Length
    features.append(int(bool(re.search(r'@', url))))   # 2. Presence of '@'
    features.append(int(bool(re.search(r'//', url[8:]))))  # 3. '//' in path after protocol
    features.append(len(hostname))                     # 4. Domain length
    features.append(url.count('.'))                    # 5. Number of dots
    features.append(int(url.startswith('https')))      # 6. Uses HTTPS
    features.append(int(bool(re.search(r'[\W_]', hostname))))  # 7. Special chars in domain
    features.append(int('ip' in hostname))             # 8. 'ip' in hostname
    features.append(len(path))                         # 9. Path length
    features.append(path.count('/'))                   # 10. Number of slashes
    features.append(path.count('-'))                   # 11. Hyphens in path
    features.append(int('login' in url.lower()))       # 12. Presence of 'login'
    features.append(int('secure' in url.lower()))      # 13. Presence of 'secure'
    features.append(int('admin' in url.lower()))       # 14. Presence of 'admin'
    features.append(int('client' in url.lower()))      # 15. Presence of 'client'
    features.append(int('.php' in path))               # 16. Ends in .php

    return features