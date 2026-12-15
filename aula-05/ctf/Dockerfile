# CTF guiado · Aula 05 · Laboratório Vereda (SIMULADO). Sem dependências além do Python.
FROM python:3.12-alpine
WORKDIR /ctf
COPY servidor.py ./
COPY app ./app
COPY dados ./dados
COPY privado ./privado
EXPOSE 8080
CMD ["python", "servidor.py", "--host", "0.0.0.0", "--porta", "8080", "--sem-navegador"]
