from flask import request, jsonify

def fazer_predicao(modeloTreinado):
    dados = request.get_json()

    if not isinstance(dados, dict):
        return jsonify({"erro": "Dados vazios ou inválidos"}), 400

    try:
        predicao = modeloTreinado.predict(dados)

        return jsonify({"predicao": predicao}), 200
    
    except Exception as e:
        return jsonify({"erro": str(e)}), 400

