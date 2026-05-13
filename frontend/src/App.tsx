import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [channels, setChannels] = useState<any[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {

    loadChannels()

    const interval = setInterval(() => {
      loadChannels()
    }, 15000)

    return () => clearInterval(interval)

  }, [])

  async function loadChannels() {

    try {

      const response = await axios.get(
        'http://127.0.0.1:8000/channels'
      )

      if (Array.isArray(response.data)) {
        setChannels(response.data)
      }

    } catch (error) {

      console.error(error)

    }
  }

  const filteredChannels = channels.filter(channel =>
    channel.channelName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )

  const activeIssues = channels.filter(
    c => c.status !== 'RUNNING'
  )

  function getStatusColor(status: string) {

    if (status === 'STOPPED') {
      return '#dc2626'
    }

    if (status === 'WARNING') {
      return '#f59e0b'
    }

    return '#16a34a'
  }

  return (

    <div
      style={{
        backgroundColor: '#0f172a',
        minHeight: '100vh',
        padding: '30px',
        color: 'white',
        fontFamily: 'Arial'
      }}
    >

      <h1
        style={{
          marginBottom: '30px',
          fontSize: '32px'
        }}
      >
        Mirth Monitoring Dashboard
      </h1>

      {/* SUMMARY CARDS */}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '30px'
        }}
      >

        <div style={cardStyle}>
          <div style={cardTitle}>Total Channels</div>
          <div style={cardValue}>
            {channels.length}
          </div>
        </div>

        <div style={cardStyle}>
          <div style={cardTitle}>Running</div>
          <div
            style={{
              ...cardValue,
              color: '#16a34a'
            }}
          >
            {
              channels.filter(c => c.status === 'RUNNING').length
            }
          </div>
        </div>

        <div style={cardStyle}>
          <div style={cardTitle}>Warnings</div>
          <div
            style={{
              ...cardValue,
              color: '#f59e0b'
            }}
          >
            {
              channels.filter(c => c.status === 'WARNING').length
            }
          </div>
        </div>

        <div style={cardStyle}>
          <div style={cardTitle}>Stopped</div>
          <div
            style={{
              ...cardValue,
              color: '#dc2626'
            }}
          >
            {
              channels.filter(c => c.status === 'STOPPED').length
            }
          </div>
        </div>

      </div>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search channels..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: '12px',
          width: '320px',
          marginBottom: '25px',
          borderRadius: '8px',
          border: '1px solid #475569',
          backgroundColor: '#f8fafc',
          color: '#0f172a',
          fontSize: '14px'
        }}
      />

      {/* ACTIVE ISSUES */}

      <div
        style={{
          backgroundColor: '#1e293b',
          padding: '20px',
          borderRadius: '12px',
          marginBottom: '30px'
        }}
      >

        <h2
          style={{
            marginTop: 0,
            marginBottom: '15px'
          }}
        >
          Active Issues
        </h2>

        {activeIssues.length === 0 ? (

          <div style={{ color: '#16a34a' }}>
            No active issues
          </div>

        ) : (

          activeIssues.map((channel, index) => (

            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #334155'
              }}
            >

              <div>
                {channel.channelName}
              </div>

              <div
                style={{
                  color: getStatusColor(channel.status),
                  fontWeight: 'bold'
                }}
              >
                {channel.status}
              </div>

            </div>

          ))

        )}

      </div>

      {/* CHANNEL TABLE */}

      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: '#1e293b',
          borderRadius: '12px',
          overflow: 'hidden'
        }}
      >

        <thead>

          <tr
            style={{
              backgroundColor: '#334155'
            }}
          >

            <th style={headerStyle}>Channel</th>
            <th style={headerStyle}>Server</th>
            <th style={headerStyle}>Status</th>
            <th style={headerStyle}>Queue</th>
            <th style={headerStyle}>Errors</th>

          </tr>

        </thead>

        <tbody>

          {filteredChannels.map((channel, index) => (

            <tr
              key={index}
              style={{
                borderBottom: '1px solid #334155'
              }}
            >

              <td style={cellStyle}>
                {channel.channelName}
              </td>

              <td style={cellStyle}>
                {channel.serverName}
              </td>

              <td
                style={{
                  ...cellStyle,
                  color: getStatusColor(channel.status),
                  fontWeight: 'bold'
                }}
              >
                {channel.status}
              </td>

              <td style={cellStyle}>
                {channel.queue}
              </td>

              <td style={cellStyle}>
                {channel.errors}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )
}

const headerStyle = {
  padding: '14px',
  textAlign: 'left' as const,
  fontSize: '14px'
}

const cellStyle = {
  padding: '14px',
  fontSize: '14px'
}

const cardStyle = {
  backgroundColor: '#1e293b',
  padding: '20px',
  borderRadius: '12px'
}

const cardTitle = {
  fontSize: '14px',
  color: '#94a3b8',
  marginBottom: '10px'
}

const cardValue = {
  fontSize: '32px',
  fontWeight: 'bold'
}

export default App