import math

def calculate_meld(bilirubin, inr, creatinine):
    """
    Calculates MELD Score.
    Formula: 3.78 * ln(bilirubin) + 11.2 * ln(INR) + 9.57 * ln(creatinine) + 6.43
    """
    # Medical validation/clamping
    if bilirubin < 1: bilirubin = 1
    if inr < 1: inr = 1
    if creatinine < 1: creatinine = 1
    if creatinine > 4: creatinine = 4
    
    score = (3.78 * math.log(bilirubin)) + (11.2 * math.log(inr)) + (9.57 * math.log(creatinine)) + 6.43
    
    # MELD score is rounded to the nearest integer
    return round(score)
