// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {emojisDetails, clickEmoji} = props
  const {emojiName, emojiUrl, id} = emojisDetails

  const onCLickEmoji = () => {
    clickEmoji(id)
  }

  return (
    <li className="emoji-card-container">
      <button type="button" className="emoji-button" onClick={onCLickEmoji}>
        <img src={emojiUrl} alt={emojiName} className="emoji-image" />
      </button>
    </li>
  )
}

export default EmojiCard
