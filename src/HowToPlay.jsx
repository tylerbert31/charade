import { useRef } from 'react'

export default function HowToPlay() {
  const dialog = useRef(null)
  const open = () => {
    dialog.current.showModal()
    // The browser focuses "Got it" and scrolls down to it; start at the top instead.
    dialog.current.focus()
    dialog.current.scrollTop = 0
  }
  const close = () => dialog.current.close()

  return (
    <>
      <button className="help" onClick={open}>How to play</button>
      {/* A tap on the backdrop lands on the dialog element itself. */}
      <dialog ref={dialog} tabIndex={-1} aria-labelledby="help-title" onClick={(e) => e.target === dialog.current && close()}>
        <div className="help-body">
          <h2 id="help-title">How to play</h2>
          <ol>
            <li>Split into <b>Group 1</b> and <b>Group 2</b>. The groups take turns.</li>
            <li>The group playing picks <b>1 or 2 actors</b>.</li>
            <li>Tap <b>Generate</b>. Only the actors read the situation.</li>
            <li>Choose the time, then tap <b>Start timer</b>. The situation hides itself, and actors can tap <b>Show</b> to check it again.</li>
            <li>Actors act it out: <b>no talking, no sounds, no spelling</b>. The rest of their group guesses out loud.</li>
            <li>Guessed it before time runs out? Tap <b>Stop</b>, then <b>+</b> for that group. If not, no point.</li>
            <li>Pass the phone to the other group. The highest score wins.</li>
          </ol>
          <p>The guess doesn’t have to be word for word. If the meaning is right, count it.</p>
          <p><b>18+</b> switches to naughty situations, for adults only.</p>
          <button className="big primary" onClick={close}>Got it</button>
        </div>
      </dialog>
    </>
  )
}
