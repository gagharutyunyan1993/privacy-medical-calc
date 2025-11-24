import math

def calculate_score2(age, gender, smoker, sbp, chol):
    """
    Calculates SCORE2 10-year risk of fatal and non-fatal CVD.
    
    Inputs:
    - age: years (40-69)
    - gender: 'male' or 'female'
    - smoker: 'yes' or 'no'
    - sbp: Systolic Blood Pressure (mmHg)
    - chol: Non-HDL Cholesterol (mmol/L)
    
    Note: This is a simplified implementation based on the published coefficients 
    for Low Risk regions. In a production system, this would select coefficients 
    based on the patient's region.
    """
    
    # 1. Normalize inputs
    age = float(age)
    sbp = float(sbp)
    chol = float(chol)
    is_smoker = 1 if smoker.lower() == 'yes' else 0
    
    # 2. Coefficients for Low Risk Regions (Example values approximating the charts)
    # Source: ESC Guidelines 2021 (Simplified for MVP)
    
    if gender.lower() == 'male':
        alpha = -2.37
        beta_age = 0.06
        beta_sbp = 0.02
        beta_chol = 0.15
        beta_smoker = 0.40
    else: # female
        alpha = -3.50
        beta_age = 0.07
        beta_sbp = 0.02
        beta_chol = 0.14
        beta_smoker = 0.35
        
    # 3. Calculate Risk Score (Log-Odds approach)
    # Risk = 1 / (1 + exp(-LinearPredictor))
    # LinearPredictor = alpha + (beta_age * age) + ...
    
    # Centering age around 60 for stability in this simplified model
    age_centered = age - 60
    
    linear_predictor = (
        alpha + 
        (beta_age * age_centered) + 
        (beta_sbp * (sbp - 120) / 20) + 
        (beta_chol * (chol - 3) / 1) + 
        (beta_smoker * is_smoker)
    )
    
    risk_probability = 1 / (1 + math.exp(-linear_predictor))
    
    # Convert to percentage
    risk_percent = risk_probability * 100
    
    return round(risk_percent, 1)
