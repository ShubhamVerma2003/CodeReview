import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from  "react-simple-code-editor"
import prism from 'prismjs'
import axios from 'axios'
import Markdown from "react-markdown"
import rehypeHighlight from 'rehype-highlight'
import "highlight.js/styles/github-dark.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(` function sum(){
              return 1+1
              }`);
  const [review, setReview] = useState(` `);

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function reviewCode() {
    try {
      const resp = await axios.post('http://localhost:3000/ai/get-response', { code })
      setReview(resp.data.response || '')
    } catch (error) {
      console.error('Error fetching review:', error)
      setReview('Failed to get review. Please try again.')
    }
  }

  return (
    <>
    <main>
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={code => setCode(code)}
            highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
            padding={10}
            style={{
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 16,
              border: '1px solid #ccc',
              borderRadius: '1rem',
              height: '100%',
              width: '100%',
            }}
          />
        </div>
        <div onClick={reviewCode} className="review">Review</div>
      </div>
      <div className="right">
        <Markdown
          rehypePlugins={[rehypeHighlight]}
          style={{
            fontSize: 12,
          }}
        >
          {review}
        </Markdown>
      </div>
    </main>
    </>
  )
}

export default App;
