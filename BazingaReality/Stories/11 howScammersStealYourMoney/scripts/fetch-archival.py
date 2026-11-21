"""Story 11 (copied from Story 10): download the archive photos from Wikimedia Commons and record each file's licence/author from its own
Commons page (API extmetadata) in media/archival-credits.json.

    python -I -X utf8 scripts/fetch-archival.py "<story folder>"
"""
import json
import time
import urllib.error
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

STORY = Path(sys.argv[1])
OUT = STORY / "media" / "images" / "archival"
OUT.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "BazingaRealityStory11/1.0 (educational video; contact via channel)"}

FILES = {
    "lustig-1931": "Victor_Lustig_DOJ_BOI_(FBI)_identification,_1931_(cropped).jpg",
    "eiffel-1925-night": "Eiffeltoren_bij_nacht_met_het_woord_'Citroën'_in_de_verlichte_letters_Exposition_des_Arts_Décoratifs_La_Tour_Eiffel_vue_de_nuit_(titel_op_object),_RP-F-2012-96-168.jpg",
    "alcatraz-1934": "Alcatraz_Island_on_July_6,_1934_-_NARA_-_23935533_(cropped).jpg",
    # --- Ch 1 · Lustig, Paris 1925, prison, old phones
    "lustig-1931-full": "Victor Lustig DOJ BOI (FBI) identification, 1931.jpg",
    "lustig-1935": "Victor Lustig.jpg",
    "lustig-mugshot": "Victor Lustig Mugshot.jpeg",
    "lustig-counterfeit-10": "Counterfeit United States $10 banknote of Victor Lustig.jpg",
    "lustig-death-cert": "Victor Lustig Death Certificate.png",
    "paris-expo-1925-night": "Exposition des arts décoratifs de nuit, esplanade des Invalides - btv1b53149112h.jpg",
    "paris-expo-1925-overview": "Exposition des arts décoratifs (vue d'ensemble) - btv1b53147853k.jpg",
    "paris-expo-1925-invalides": "Paris-FR-75-Expo 1925 Arts décoratifs-vue esplanade des Invalides.jpg",
    "paris-1925-rue-richer": "Paris, 19-6-25 (la rue Richer, prise du balcon de l'agence Rol) - btv1b531498555.jpg",
    "paris-1925-rain": "Pluie à Paris, juin 1925 - btv1b531509477.jpg",
    "paris-1925-bookshop": "Librairie Stock, 155 rue Saint-Honoré, Paris - btv1b531498125.jpg",
    "eiffel-1888-construction": "Louis-Emile Durandelle, The Eiffel Tower - State of the Construction, 1888.jpg",
    "eiffel-lightning-1902": "Lightning striking the Eiffel Tower - NOAA.jpg",
    "vienna-1925-street": "Ernst Graner Mölkerbastei Schreyvogelgasse Vienna 1925 dgE.jpg",
    "alcatraz-1930s-ship": "USS Oklahoma (BB-37) passing Alcatraz in the 1930s.jpg",
    "alcatraz-map-1930s": "Map of Alcatraz Island, San Francisco Bay.jpg",
    "secret-service-counterfeit-1938": "Checking over confiscated counterfeit currency at the Secret Service Div. of the Treasury, 10-38 LCCN2016874184.jpg",
    "secret-service-counterfeit-tools": "Counterfeit equipment and fake $10 gold coins made out of copper pennies on display at the U.S. Secret Service Museum.jpg",
    "switchboard-1922": "Telephone switchboard operators, ca 1922 (MOHAI 5108).jpg",
    "switchboard-woman-1922": "Woman at switchboard, Seattle, ca 1922 (MOHAI 1042).jpg",
    "western-union-1920": "Interior of Western Union telegraph office, ca 1920 (MOHAI 6368).jpg",
    "rotary-phone": "Grey rotary dial telephone.jpg",
    # --- Turn / research / agencies
    "fbi-hq-dusk": "FBI headquarters at dusk.jpg",
    "fbi-hq-2024": "FBI Headquarters - J. Edgar Hoover Building (53840035941).jpg",
    "fbi-hq-night": "FBI Headquarters at night.jpg",
    "ic3-seal": "Seal of the FBI Internet Crime Complaint Center.png",
    "ftc-building": "Federal Trade Commission Building 2.jpg",
    "ftc-apex-1937": "Exterior of the Apex building, new home of the Federal Trade Commission LCCN2016872023.jpg",
    "cia-hq-aerial": "Aerial view of CIA headquarters, langley, virginia 14271a.tif",
    "exeter-clock-tower": "University of Exeter Clock tower.jpg",
    "exeter-plaza": "Open plaza, Exeter University - geograph.org.uk - 5277115.jpg",
    "ut-austin-tower": "University of Texas Main Building Tower 2.jpg",
    "un-geneva": "Palace of Nations Geneva 20102014 02.jpg",
    "un-geneva-council": "United Nations Geneva Council Chamber.jpg",
    # --- Ch 2–4 · phone scams, fake proof, gift cards
    "ssn-card-1943": "PD social security card 2.png",
    "ssn-poster-1940s": 'Poster, "Hold on to Your Social Security Card" - NARA - 514504.jpg',
    "ssn-card-modern": "Social Security card (09-61).jpg",
    "tech-support-popup": "Example of a technical support scam popup.png",
    "phishing-bank": "PhishingTrustedBank.png",
    "phishing-email-fr": "Email account phishing fr.jpg",
    "phishing-infographic": "Phishing infographic (3770167).jpeg",
    "itunes-card-50": "Apple iTunes Gift Card 50 US Dollar.jpg",
    "itunes-cards-japan": "ITunes Gift Card in Japan 2013.jpg",
    "itunes-card-2015": "ITunes Gift Card 2015.jpg",
    "gift-cards-roblox": "Roblox gift cards.jpg",
    "macbook-ipad": "Size comparison between an Macbook, iPad and iPhone.jpg",
    "amazon-locker": "Amazon Hub Locker - Ricky (Tempe, Arizona).jpg",
    "elderly-woman-phone-window": "Elderly woman standing next to a window and looking at her phone.jpg",
    "elderly-woman-phone-laptop": "Elderly woman multitasking on the phone while managing tasks on her laptop.jpg",
    # --- Ch 5–6 · pig butchering, crypto, moving the money, Elkhart
    "romance-scam-target": "OnlineRomanceScamTarget.PNG",
    "dating-scam-passport": "DatingScamPassport.jpg",
    "whatsapp-chat": "WhatsApp Chatting with Dark Mode.jpg",
    "telegram-chats": "Telegram Chats List on iOS.png",
    "bitcoin-atm-miami": "Athena Bitcoin ATM at Gas Station, Downtown Miami Florida, December 2023.jpg",
    "bitcoin-atm-prague": "Bitcoin ATM Prague.jpg",
    "crypto-atm-peoria": "CoinFlip® Cryptocurrency ATM in Peoria, Illinois.jpg",
    "usdt-logo": "USDT Logo.png",
    "cash-seized-1": "Cash seized from Milos Dukic (28556836174).jpg",
    "cash-seized-2": "Op Krona cash 2 (26755066032).jpg",
    "elkhart-city-hall": "City of Elkhart Kansas City hall.jpg",
    "elkhart-1900s": "Elkhart, Kansas (circa 1900-1910).jpg",
    "elkhart-windmill": "Windmill displays human impacts in Elkhart, KS. (7d0fe0254b7c49cd89eac6936c0fd464).JPG",
    "elkhart-prairie": "An overlook with views at Point of Rocks in Elkhart, Kansas (301625aa821c43ccb93316bbb04ab3d4).JPG",
    # --- Ch 7 · compounds
    "kk-park": "KKPark.jpg",
    "shwe-kokko": "Shwe Kokko Scam City, Myawaddy, Myanmar.jpg",
    "shwe-kokko-2": "ShweKokko.jpg",
    "saixigang": "Saixigang.jpg",
    "myawaddy-border": "Myanmar Thailand Border Myawaddy.jpg",
    "myawaddy-complex": "Myawaddy Complex.jpg",
    "sihanoukville-casino": "New Macao Casino Sihanoukville (cropped).jpg",
    "fbi-thai-police-scam-compound": "FBI and Royal Thai Police Reviewing Seized Electronics from a Suspected Scam Compound.jpg",
    "manila-scam-farm-1": "Raided gang-run internet ‘scam farm’ in Manila, the Philippines (53831880286).jpg",
    "manila-scam-farm-2": "Raided gang-run internet ‘scam farm’ in Manila, the Philippines (53832317085).jpg",
    "manila-scam-farm-3": "Raided gang-run internet ‘scam farm’ in Manila, the Philippines (53831881236).jpg",
    "bamban-scam-farm": "Raided gang-run internet ‘scam farm’ in Bamban, north of Manila, the Philippines (53831885391).jpg",
    # --- Ch 7b · Hong Kong / deepfake
    "hk-skyline-night": "Hong Kong night skyline (central) 2013-11-25.jpg",
    "hk-skyscrapers-typhoon": "Hong Kong skyscrapers in a night of typhoon.jpg",
    "hk-harbour-day": "Victoria Harbour skyscrapers.jpg",
    "video-conference": "DSRCC Video Conference Call With SRSG (14332888657).jpg",
    "deepfake-ted2019": "DigiDoug DeepFake at TED2019.jpg",
    "deepfake-male-female": "Male and female deepfake.jpg",
    "audio-deepfake-detection": "Audio deepfake detection.png",
    # --- VIDEO (original files → media/videos/archival/; transcode to mp4 for Remotion)
    "v-alcatraz": "Alcatraz.webm",
    "v-alcatraz-cell-doors": "Alcatraz San Francisco's Prison The Sound of the Cell Doors.webm",
    "v-hk-night-2020": "Hong Kong Island Night Cityscape 2020.webm",
    "v-hk-skyline-night": "Hong Kong Skyline at Night.webm",
    "v-doj-call-center-2016": "Dozens of Individuals Indicted in Multimillion-Dollar Indian Call Center Scam Targeting U.S. Victims.webm",
    "v-fbi-charity-scams": "Inside the FBI Podcast- Charity Scams.webm",
    "v-switchboard-1947": "ARNHEM KAN WEER AUTOMATISCH TELEFONEREN-PGM4011942.webm",
}


def get(url):
    # one try only (user, 2026-11-12: "if one thing is not getting downloaded move to next one")
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


strip = lambda h: re.sub(r"<[^>]+>", "", h or "").strip()
prev = STORY / "media" / "archival-credits.json"
credits = json.loads(prev.read_text(encoding="utf8")) if prev.exists() else {}
for key, name in FILES.items():
    if key in credits and (STORY / credits[key]["file"]).exists():
        continue  # already downloaded + credited: no request at all
    time.sleep(20)  # gentle pace: one file every ~20 s
    q = urllib.parse.urlencode({"action": "query", "titles": f"File:{name}", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 3840, "format": "json"})
    try:
        page = next(iter(json.loads(get(f"https://commons.wikimedia.org/w/api.php?{q}"))["query"]["pages"].values()))
    except Exception as e:
        print(f"{key}: SKIPPED (info request failed: {e})", flush=True)
        continue
    if "imageinfo" not in page:
        print(f"{key}: NOT FOUND ({name})", flush=True)
        continue
    ii = page["imageinfo"][0]
    md = ii["extmetadata"]
    video = key.startswith("v-")
    src = ii["url"] if video else (ii.get("thumburl") or ii["url"])
    ext = Path(urllib.parse.urlparse(src).path).suffix.lower() or ".jpg"
    dest = (STORY / "media" / "videos" / "archival" if video else OUT) / f"{key}{ext}"
    dest.parent.mkdir(parents=True, exist_ok=True)
    if not dest.exists():
        try:
            dest.write_bytes(get(src))
        except Exception as e:
            print(f"{key}: SKIPPED (download refused: {e})", flush=True)
            continue
    credits[key] = {
        "title": name,
        "file": dest.relative_to(STORY).as_posix(),
        "commons": ii["descriptionurl"],
        "licence": strip(md.get("LicenseShortName", {}).get("value")),
        "licenceUrl": md.get("LicenseUrl", {}).get("value", ""),
        "author": strip(md.get("Artist", {}).get("value"))[:200],
        "credit": strip(md.get("Credit", {}).get("value"))[:200],
        "date": strip(md.get("DateTimeOriginal", {}).get("value"))[:60],
        "size": f'{ii.get("thumbwidth", ii["width"])}x{ii.get("thumbheight", ii["height"])}',
    }
    print(f"{key}: {credits[key]['licence']} · {credits[key]['author'][:60]} · {credits[key]['size']}")
(STORY / "media" / "archival-credits.json").write_text(json.dumps(credits, indent=2, ensure_ascii=False), encoding="utf8")
