import pandas as pd
import joblib

COLUNAS_NUMERICAS = ["Age", "Height", "Weight", "FCVC", "NCP", "CH2O", "FAF", "TUE"]
COLUNAS_CATEGORICAS = [
    "Gender",
    "family_history_with_overweight",
    "FAVC",
    "CAEC",
    "SMOKE",
    "SCC",
    "CALC",
    "MTRANS",
]
TODAS_COLUNAS = COLUNAS_NUMERICAS + COLUNAS_CATEGORICAS

class ModeloTreinado:
    def __init__(self, model_path: str = "modelo_salvo/modelo_mvp.joblib"):
        self.model = joblib.load(model_path)

    def predict(self, dados: dict) -> str:
        df = pd.DataFrame([{col: dados[col] for col in TODAS_COLUNAS}])

        for col in COLUNAS_NUMERICAS:
            df[col] = pd.to_numeric(df[col])

        for col in COLUNAS_CATEGORICAS:
            df[col] = df[col].astype(str)

        predicao = self.model.predict(df)[0]
        return str(predicao)