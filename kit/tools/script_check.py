#!/usr/bin/env python3
"""Thin wrapper: the checker lives with the script skill (skills/script/scripts/script_check.py)."""
import os, runpy, sys
here = os.path.dirname(os.path.abspath(__file__))
target = os.path.join(here, "..", "..", "skills", "script", "scripts", "script_check.py")
sys.argv[0] = target
runpy.run_path(target, run_name="__main__")
