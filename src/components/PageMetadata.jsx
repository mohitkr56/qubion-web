import { useEffect } from 'react'

export default function PageMetadata({ metadata }) {
  useEffect(() => {
    document.title = metadata.title
    let description = document.querySelector('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.append(description)
    }
    description.content = metadata.description
  }, [metadata])

  return null
}