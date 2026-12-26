"""Check: k consecutive numbers, is gcd(sum, product) bigger than 1?"""
from math import gcd, prod

for k in range(2, 21):
    results = [gcd(sum(run), prod(run)) for run in (range(n, n + k) for n in range(1, 2001))]
    if k == 2:
        assert all(g == 1 for g in results)
        print("k = 2: the common factor is always 1")
    else:
        assert all(g > 1 for g in results)
        print(f"k = {k}: always bigger than 1, smallest found {min(results)}")
