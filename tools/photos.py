"""Which of the book's credited photos the app may include. Used by extract.py and fulltext.py.

The preface of University Physics Volume 1 says noncommercial users may reuse the book's openly licensed art
if they give the same attribution (https://openstax.org/books/university-physics-volume-1/pages/preface).
The app is free, so credited photos are included, always with the full credit line from the book's caption.

A photo stays out if its credit has a copyright sign, or if it is listed below by file name.
"""

LEFT_OUT = {
    # Figure 12.1, stilt walkers. The photographer sells his work, and no open license for this photo was found.
    "CNX_UPhysics_12_00_StuartRed.jpg",
}


def is_credited(caption):
    return "(credit" in caption.lower()


def may_include(caption, name):
    return "©" not in caption and name not in LEFT_OUT
