import "./Congrats.css"


export default function Congrats({text, a, b}) {
  return(
    <div className = "congratulations">
    <h1>Congratulations!</h1>
    <p>{text} <span>{a}</span>{b}</p>
    <button>Get Started</button>
    </div>
  )
}
