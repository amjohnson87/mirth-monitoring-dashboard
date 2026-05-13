const express = require('express')
const axios = require('axios')
const cors = require('cors')
const https = require('https')

const app = express()

app.use(cors())

const USERNAME = 'admin'
const PASSWORD = 'admin123'

const httpsAgent = new https.Agent({
    rejectUnauthorized: false
})

app.get('/', (req, res) => {

    res.json({
        status: 'running'
    })

})

app.get('/channels', async (req, res) => {

    try {

        const response = await axios.get(
            'https://localhost:8444/api/channels/statuses',
            {
                auth: {
                    username: USERNAME,
                    password: PASSWORD
                },
                headers: {
                    'X-Requested-With': 'OpenAPI',
                    'Accept': 'application/json'
                },
                httpsAgent
            }
        )

        const data = response.data

        const dashboardStatus = data.list.dashboardStatus

        const channels = dashboardStatus.map(channel => {

            let status = 'RUNNING'

            if (channel.state === 'STOPPED') {
                status = 'STOPPED'
            }

            return {
                channelName: channel.name,
                serverName: 'FAKE-MIRTH-01',
                status,
                queue: 0,
                errors: 0
            }

        })

        res.json(channels)

    } catch (error) {

        console.error(error.message)

        res.status(500).json({
            error: error.message
        })

    }

})

app.listen(8000, () => {

    console.log('Backend running on port 8000')

})