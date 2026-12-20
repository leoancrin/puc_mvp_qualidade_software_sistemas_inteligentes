# backend/tests/test_modelo_desempenho.py
import pandas as pd
from sklearn.metrics import accuracy_score, f1_score, recall_score

from modelo_service import ModeloTreinado, TODAS_COLUNAS
from tests.dados_teste import monta_dados_teste

# Thresholds mínimos aceitáveis para aprovação do modelo
# o modelo obteve 0.95 em todos os parâmetros
MIN_F1_MACRO = 0.90 # relação entre verdadeiros positivos, falso positivos e falso negativos
MIN_ACCURACY = 0.90 # total de acertos / total de registros
MIN_RECALL_MACRO = 0.90 # total de acertos de uma classe / total de registros daquela classe

COLUNA_ALVO = "NObeyesdad"
CAMINHO_MODELO = "modelo_salvo/modelo_mvp.joblib"


def carregar_modelo():
    return ModeloTreinado(model_path=CAMINHO_MODELO)


def carregar_dados_avaliacao():
    dados = monta_dados_teste()

    X = dados[TODAS_COLUNAS].copy()
    y_true = dados[COLUNA_ALVO].astype(str).tolist()
    
    return X, y_true


def test_f1_macro_modelo():
    modelo = carregar_modelo()
    X, y_true = carregar_dados_avaliacao()
    y_pred = [modelo.predict(registro) for registro in X.to_dict(orient="records")]

    f1 = f1_score(y_true, y_pred, average="macro", zero_division=0)
    assert f1 >= MIN_F1_MACRO


def test_acuracia_modelo():
    modelo = carregar_modelo()
    X, y_true = carregar_dados_avaliacao()
    y_pred = [modelo.predict(registro) for registro in X.to_dict(orient="records")]

    acc = accuracy_score(y_true, y_pred)
    assert acc >= MIN_ACCURACY


def test_recall_macro_modelo():
    modelo = carregar_modelo()
    X, y_true = carregar_dados_avaliacao()
    y_pred = [modelo.predict(registro) for registro in X.to_dict(orient="records")]

    rec = recall_score(y_true, y_pred, average="macro", zero_division=0)
    assert rec >= MIN_RECALL_MACRO
