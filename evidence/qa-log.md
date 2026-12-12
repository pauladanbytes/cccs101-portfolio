# QA Log

**Student:** Paul Gabriel II R. Adan    
**Section:** BSCS-1B
**Site URL:** https://pauladanbytes.github.io/cccs101-portfolio/index.html
**Testing date:** 12/9/26

## Test Matrix

| Page | HTML valid | 1280 px | 768 px | 375 px | 320 px | Keyboard + skip link | Second browser |
|---|---|---|---|---|---|---|---|
| index.html | PASS | PASS | Fixed(B01) | PASS | PASS | PASS | PASS |
| about.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| projects.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| domains.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| reflections.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| contact.html || PASS | PASS | PASS | PASS | PASS | PASS | PASS |

## CSS and Accessibility Results

- CSS validator (style.css): PASS
- Lighthouse Accessibility score (live home page): 100/100
- WCAG 2.2 checklist completed for all six pages: COMPLETED
- 200% zoom and 320 px reflow checked: PASS
- Contrast checked (minimum 4.5:1 for body text): PASS

## Bug Log

| Bug ID | Page and width | What happened | Cause | Fix | Fix commit | Retest result |
|---|---|---|---|---|---|---|
| [B01] | [index / 768] | "Gaby" button not showing on small devices | Button was hidden below the 760px breakpoint | 	Enabled wrapping and displayed the button on small screens | [fix: commit message] | PASS |

Add one row for every failed check. Each bug must have its own fix commit and a recorded retest. If no bugs are found after testing, state that honestly and explain what was tested.

## Testing Notes

- Browser 1: Google Chrome	143.0.7499.193
- Browser 2: Mozilla Firefox 162.0
- Device toolbar / viewport testing performed: [Date and notes]
- Keyboard-only testing performed: - 
    12/9/26
   Tab – Move to the next link or button.
- 12/9/26 Shift + Tab – Move to the previous element.
-12/9/26  Enter – Activate a link or button.
- 12/9/26 Space – Activate buttons or checkboxes when appropriate.
