from pathlib import Path

from qul_tafsir import load_qul_quran_script


ROOT = Path(__file__).resolve().parent


def generate_collection():
    ayat = load_qul_quran_script(ROOT / "imlaei-script-ayah-by-ayah.json")
    for tafsir_json in sorted((ROOT / "tafsirs").glob("*.json")):
        ayat.add_tafsir_from_qul_json(
            tafsir_json, tafsir_json.stem.removeprefix("tafsir-")
        )
    return ayat


if __name__ == "__main__":
    ayat = generate_collection()
    print(ayat[1:1].text)
