SERVICES = [
    {
        "id": "knotless",
        "name": "Knotless Braids",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "knotless",
        "blurb": "Neat, lightweight knotless braids. Studio hairpiece included — or R550 (bra length) / R650 (bum length) with your own hairpiece.",
        "base_price": 750,
        "deposit_rate": 0.3,
        "length_options": [
            {"label": "Bra length", "add": 0, "own_price": 550},
            {"label": "Bum length", "add": 100, "own_price": 650},
        ],
    },
    {
        "id": "french-curl",
        "name": "French Curl Braids",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "included_only",
        "blurb": "Soft, bouncy French curl braids finished cleanly from root to tip. Studio hairpiece included.",
        "base_price": 950,
        "deposit_rate": 0.3,
        "length_options": [
            {"label": "Short", "add": 0},
            {"label": "Long", "add": 50},
        ],
    },
    {
        "id": "fulani",
        "name": "Fulani Braids",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "cornrow_minus_100",
        "blurb": "Detailed Fulani cornrow and braid styling. Studio hairpiece included (R100 off if you bring your own hairpiece).",
        "base_price": 750,
        "deposit_rate": 0.3,
        "length_options": [
            {"label": "Short", "add": 0},
            {"label": "Long", "add": 100},
        ],
    },
    {
        "id": "bohemian",
        "name": "Bohemian Braids",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "included_only",
        "blurb": "Long boho braids with soft, flowing curls — starting from R850 depending on curl fullness.",
        "base_price": 850,
        "deposit_rate": 0.3,
        "length_options": [
            {"label": "Long (standard curls)", "add": 0},
            {"label": "Long (extra curls)", "add": 150},
        ],
    },
    {
        "id": "straight-back",
        "name": "Straight Back / Straight Up",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "cornrow_minus_100",
        "blurb": "Clean, neat cornrows starting from R550 depending on length and size (R100 off if you bring your own hairpiece).",
        "base_price": 550,
        "deposit_rate": 0.3,
        "length_options": [
            {"label": "Short / standard", "add": 0},
            {"label": "Medium", "add": 100},
            {"label": "Long", "add": 200},
        ],
    },
    {
        "id": "pondo",
        "name": "Pondo",
        "category": "braids",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "none",
        "blurb": "Traditional, sculpted Pondo styling finished cleanly and comfortably.",
        "base_price": 550,
        "deposit_rate": 0.3,
        "length_options": None,
    },
    {
        "id": "installation",
        "name": "Weave Installation",
        "category": "weaves",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "none",
        "blurb": "Neat, secure weave installation with a seamless, natural-looking finish.",
        "base_price": 550,
        "deposit_rate": 0.3,
        "length_options": None,
    },
    {
        "id": "relax",
        "name": "Relaxer Treatment",
        "category": "maintenance",
        "weekday": True,
        "consult_only": False,
        "hairpiece_rule": "none",
        "blurb": "Gentle, even hair relaxing and conditioning care in the comfort of your home.",
        "base_price": 350,
        "deposit_rate": 0.3,
        "length_options": None,
    },
]

WEEKEND_SLOTS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]
WEEKDAY_SLOTS = ["07:00", "08:00", "17:00", "18:00", "19:00"]


def get_service_by_id(service_id: str):
    return next((s for s in SERVICES if s["id"] == service_id), None)


def compute_pricing(
    service: dict,
    size_label: str | None = None,
    length_label: str | None = None,
    hairpiece: str | None = None,
) -> tuple[int, int]:
    total = service["base_price"]
    matched_length = None

    if service.get("length_options") and length_label:
        matched_length = next(
            (o for o in service["length_options"] if o["label"].lower() == length_label.lower()),
            None,
        )
        if matched_length:
            total += matched_length["add"]

    is_own_hairpiece = bool(hairpiece and "own" in hairpiece.lower())
    rule = service.get("hairpiece_rule")

    if is_own_hairpiece:
        if rule == "knotless" and matched_length and "own_price" in matched_length:
            total = matched_length["own_price"]
        elif rule == "cornrow_minus_100":
            total = max(0, total - 100)

    if service.get("consult_only"):
        deposit = total
    else:
        deposit = round((total * service["deposit_rate"]) / 10) * 10
    return int(total), int(deposit)