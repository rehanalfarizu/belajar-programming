import sys
from pathlib import Path

import yaml


def read_config(path):
    return yaml.safe_load(path.read_text(encoding="utf-8"))


if __name__ == "__main__":
    config = read_config(Path(sys.argv[1]))
    print(config["service"])
    print(config["health"]["retries"])
    print(",".join(config["checks"]))
