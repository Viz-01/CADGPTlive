import { useState } from "react";
import "../styles/globals.css";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setMessages([...messages, userMessage, { role: "assistant", content: data.reply }]);
  };

  return (
    <div className="container">
      <h1 className="title">CadGPT</h1>
      <div className="chat-box">
        {messages.map((msg, i) => (
          <p key={i} className={msg.role === "user" ? "user-msg" : "bot-msg"}>
            <b>{msg.role === "user" ? "You: " : "CadGPT: "}</b>{msg.content}
          </p>
        ))}
      </div>
      <div className="input-row">
        <input
          type="text"
          value={input}
          placeholder="Type your design query..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
import { useState } from 'react'

const PRESETS = [
  { title: 'Parametric Propeller (10")', prompt: 'You are an expert mechanical designer. Create a parametric propeller model for a 10-inch drone: provide parameters (diameter, pitch, chord distribution, twist law, airfoil suggestion) and a short step-by-step Fusion360 modeling plan. Output JSON with parameters and brief plain-language steps.' },
  { title: 'FEA Shaft Checklist', prompt: 'You are an FEA engineer. For a shaft subject to bending and torsion, list assumptions, mesh strategy, BCs, element types and success criteria.' },
  { title: 'Manufacturing Notes (Bracket)', prompt: 'You are a manufacturing engineer. For a turned-and-milled aluminum bracket, list tolerances, surface finish, critical dims, tooling suggestions and inspection steps.' }
]

export default function Home() {
  const [input, setInput] = useState('')
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(false)

  async function send(message) {
    if (!message?.trim()) return
    setLoading(true)
    setReply('Thinking...')
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      const data = await res.json()
      setReply(data.reply || data.error || 'No response')
    } catch (err) {
      setReply('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>CadGPT</h1>
          <div className="description">AI assistant for CAD, FEA and manufacturing — built for mechanical engineers.</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:12,color:'#64748b'}}>Live version — requires OPENAI_API_KEY</div>
        </div>
      </div>

      <div className="presets">
        {PRESETS.map(p => <button key={p.title} className="preset" onClick={() => setInput(p.prompt)}>{p.title}</button>)}
      </div>

      <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your CAD or FEA question here..." />
      <div style={{display:'flex',gap:8,marginTop:10}}>
        <button onClick={() => send(input)} disabled={loading}>{loading ? 'Thinking...' : 'Ask CadGPT'}</button>
        <button onClick={() => { setInput(''); setReply('') }} style={{background:'#e6e6e0',color:'#0f172a'}}>Clear</button>
      </div>

      <div className="response">{reply}</div>

      <div className="footer">Deploy to Vercel → Add environment variable OPENAI_API_KEY → Redeploy</div>
    </div>
  )
}
