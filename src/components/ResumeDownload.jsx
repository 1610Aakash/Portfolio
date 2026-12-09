import { useState } from 'react'
import { personal } from '../data/portfolio'

export default function ResumeDownload({ children, className = '' }) {
  const [message, setMessage] = useState('')

  const verifyAndDownload = async (event) => {
    event.preventDefault()
    setMessage('')

    try {
      const response = await fetch(personal.resumeUrl, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''
      if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
        throw new Error(`Add your original PDF at public/resume/${personal.resumeFileName}.`)
      }

      const downloadLink = document.createElement('a')
      downloadLink.href = personal.resumeUrl
      downloadLink.download = personal.resumeFileName
      document.body.append(downloadLink)
      downloadLink.click()
      downloadLink.remove()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not verify the resume PDF. Please try again.')
    }
  }

  return (
    <span className="resume-download-wrap">
      <a
        className={className}
        href={personal.resumeUrl}
        download={personal.resumeFileName}
        onClick={verifyAndDownload}
      >
        {children}
      </a>
      {message && <span className="resume-status" role="status">{message}</span>}
    </span>
  )
}
