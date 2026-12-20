from flask import Flask
from flask_cors import CORS

from modelo_service import ModeloTreinado
from modelo_execute import fazer_predicao

app = Flask(__name__)
CORS(app)

modelo = ModeloTreinado("modelo_salvo/modelo_mvp.joblib") 
    
@app.route("/")
def inicia_api():    
    return "<p>API de execução de modelo de predição de obesidade. Para utilizar acesse a rota /modelo</p>"

@app.post("/modelo")
def executa_modelo():
    return fazer_predicao(modelo)

