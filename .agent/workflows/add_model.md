---
description: How to add a new medical risk model to the application
---

# Adding a New Medical Risk Model

Follow this workflow to add a new calculator (e.g., SCORE2, MELD) to the application.

## 1. Create the Python Logic
1.  Create a new file: `src/models/<model_name>/model.py`.
2.  Implement the calculation function. It must accept simple types (int, float, str) and return a result.
3.  **Constraint:** Do not import heavy libraries (pandas, scipy) unless absolutely necessary. Stick to `math` and `numpy` (if loaded).

```python
# src/models/meld/model.py
import math

def calculate(bilirubin, inr, creatinine):
    # Implementation...
    return score
```

## 2. Create the Configuration
1.  Create `src/models/<model_name>/config.json`.
2.  Define the inputs, outputs, and metadata.

```json
{
  "id": "meld_score",
  "title": "MELD Score",
  "inputs": [
    {"name": "bilirubin", "label": "Bilirubin", "type": "number", "min": 0},
    {"name": "inr", "label": "INR", "type": "number", "min": 0}
  ],
  "python_file": "model.py",
  "entry_point": "calculate"
}
```

## 3. Register the Model
1.  Open `src/models/registry.js` (or similar).
2.  Import the config and add it to the list of available calculators.

## 4. Test Locally
1.  Run `npm run dev`.
2.  Navigate to the new calculator.
3.  **Verify:** Check that the inputs render correctly and the calculation returns the expected value.
