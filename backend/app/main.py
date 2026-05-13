from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests
import urllib3

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

USERNAME = "admin"
PASSWORD = "admin123"

BASE_URL = "https://localhost:8444/api"

HEADERS = {
    "X-Requested-With": "OpenAPI",
    "Accept": "application/json"
}

@app.get("/")
def root():
    return {"status": "running"}

@app.get("/channels")
def get_channels():

    response = requests.get(
        f"{BASE_URL}/channels/statuses",
        auth=(USERNAME, PASSWORD),
        headers=HEADERS,
        verify=False
    )

    if response.status_code != 200:
        return {
            "error": "Unable to retrieve channel statuses",
            "status_code": response.status_code,
            "details": response.text
        }

    data = response.json()

    dashboard_status = data["list"]["dashboardStatus"]

    channels = []

    for channel in dashboard_status:

        channel_name = channel.get("name")
        state = channel.get("state", "STARTED")

        status = "RUNNING"

        if state == "STOPPED":
            status = "STOPPED"

        channels.append({
            "channelName": channel_name,
            "serverName": "FAKE-MIRTH-01",
            "status": status,
            "queue": 0,
            "errors": 0
        })

    return channels