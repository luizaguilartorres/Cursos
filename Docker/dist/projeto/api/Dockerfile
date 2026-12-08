FROM python:3.13-slim
WORKDIR /app
COPY servidor.py .
RUN install -d -o 10001 -g 10001 /dados \
    && install -o 10001 -g 10001 /dev/null /dados/.keep
ENV DB_PATH=/dados/estudos.sqlite3
USER 10001:10001
EXPOSE 8000
CMD ["python", "-u", "servidor.py"]
