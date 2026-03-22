// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {isWon, score, onReset} = props
  const imageUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const text = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? "Best Score" : "Score"

  const onClickPlayAgain = () => {
    onReset()
  }
  return (
    <>
      <div className="contianer">
        <img src={imageUrl} alt="win or lose" className="win-or-lose-image" />
        <h1>{text}</h1>
        <p className="best-score-text">{scoreLabel}</p>
        <p className="result-text">{score}/12</p>
        <button
          type="button"
          className="play-again-button"
          onClick={onClickPlayAgain}
        >
          Play Again
        </button>
      </div>
    </>
  )
}

export default WinOrLoseCard
