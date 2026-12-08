FROM python:3.13-slim
WORKDIR /app
COPY servidor.py .
ENV LAB_HOST=0.0.0.0
USER 65532:65532
CMD ["python", "servidor.py"]
