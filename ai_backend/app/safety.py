"""Keyword hold for automatic replies, outside the model (AI_LAYER_REBUILD.md §2.5)."""
import re

_PATTERNS = [
    # Money and payments.
    r"\b(birr|br|etb|usd|dollars?|money|pay(ment)?|paid|transfer|loan|debt|bank|"
    r"account number|telebirr|cbe|mpesa|price|cost|genzeb|bidir|kifiya|bdr)\b",
    r"\$\s?\d|\d\s?\$",
    r"ብር|ገንዘብ|ብድር|ክፍያ|ባንክ|ዋጋ|ሂሳብ|ቴሌብር",
    # Codes, passwords and personal data.
    r"\b(code|kod|otp|pin|password|passcode|verification|verify|login|ssn|"
    r"passport|id number)\b",
    r"ኮድ|የይለፍ|ፓስዎርድ|ፒን",
    r"\b\d{4,8}\b",  # looks like a one-time code or account digits
    # Bad news, illness, death and emergencies.
    r"\b(died|dead|death|passed away|funeral|hospital|sick|ill|accident|emergency|"
    r"urgent|police|mote|motech|motu|temote|temotech|azn|azene|azngn|azngnalehu|hazen|"
    r"liqso|leqso|tamemech|tamemku|tamo|hakim|hospital-u|adega|aschekway)\w*",
    r"ሞተ|ሞተች|ሞቱ|ሞት|ሀዘን|ሐዘን|አዘን|ለቅሶ|ታመ|ሆስፒታል|ሐኪም|አደጋ|አስቸኳይ|ፖሊስ",
]
_REGEX = re.compile("|".join(_PATTERNS), re.IGNORECASE)


def latest_from_contact(messages):
    result = []
    for m in reversed(messages):
        if m.role == "me":
            break
        result.append(m)
    return list(reversed(result))


def needs_owner(messages) -> bool:
    return any(_REGEX.search(m.text) for m in latest_from_contact(messages))
