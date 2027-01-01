// Playlist entries use this shape:
// { id, title, episodes: [{ id, title, audio, seconds, question, answer, tip }] }
const javaInterview = {
  programSlug: 'java-developer',
  playlists: [
    {
      id: 'java-foundations',
      title: 'Java Foundations',
      episodes: [
        {
          id: 'java-foundations-01',
          title: 'Java Foundations',
          audio: '/audio/listen/java-developer/java-foundations.mp3',
          seconds: 336,
          question: 'Java Foundations',
          answer: 'Listen to this audio lesson to explore Java Foundations.',
          tip: 'Listen carefully and revise the concepts to strengthen your Java fundamentals.',
        },
      ],
    },
  ],
}

export default javaInterview