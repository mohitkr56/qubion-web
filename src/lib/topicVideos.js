function isValidSeconds(seconds) {
  return Number.isFinite(seconds) && seconds >= 0
}

export function getTopicVideos(topic) {
  const videos = Array.isArray(topic?.videos)
    ? topic.videos.filter((video) => typeof video?.id === 'string' && video.id.trim())
    : []

  if (videos.length) {
    return videos.map((video) => ({
      ...video,
      id: video.id.trim(),
      seconds: isValidSeconds(video.seconds) ? video.seconds : 0,
    }))
  }

  if (typeof topic?.videoId === 'string' && topic.videoId.trim()) {
    return [{
      id: topic.videoId.trim(),
      seconds: isValidSeconds(topic.durationSeconds) ? topic.durationSeconds : 0,
    }]
  }

  return []
}

export function getTopicVideoDuration(topic) {
  return getTopicVideos(topic).reduce((total, video) => total + video.seconds, 0)
}

export function getVideosDuration(topics) {
  return topics.reduce((total, topic) => total + getTopicVideoDuration(topic), 0)
}