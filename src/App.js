import {Component} from 'react'
import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'
import {Button, TextArea} from './styledComponents'
import './App.css'

class App extends Component {
  state = {
    isBoldActive: false,
    isItalicActive: false,
    isUnderlineActive: false,
  }

  onClickBold = () => {
    this.setState(prevState => ({
      isBoldActive: !prevState.isBoldActive,
    }))
  }

  onClickItalic = () => {
    this.setState(prevState => ({
      isItalicActive: !prevState.isItalicActive,
    }))
  }

  onClickUnderline = () => {
    this.setState(prevState => ({
      isUnderlineActive: !prevState.isUnderlineActive,
    }))
  }

  render() {
    const {isBoldActive, isItalicActive, isUnderlineActive} = this.state

    return (
      <div className="bg-container">
        <div className="sub-container">
          <div className="left-container">
            <h1 className="heading">Text Editor</h1>
            <img
              src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
              alt="text editor"
              className="image"
            />
          </div>
          <div className="right-container">
            <ul className="btn-container">
              <li>
                <Button
                  data-testid="bold"
                  onClick={this.onClickBold}
                  isBoldActive={isBoldActive}
                >
                  <VscBold />
                </Button>
              </li>
              <li>
                <Button
                  data-testid="italic"
                  onClick={this.onClickItalic}
                  isItalicActive={isItalicActive}
                >
                  <GoItalic />
                </Button>
              </li>
              <li>
                <Button
                  data-testid="underline"
                  onClick={this.onClickUnderline}
                  isUnderlineActive={isUnderlineActive}
                >
                  <AiOutlineUnderline />
                </Button>
              </li>
            </ul>

            <hr color="334155" />
            <TextArea
              rows="10"
              isBoldActive={isBoldActive}
              isItalicActive={isItalicActive}
              isUnderlineActive={isUnderlineActive}
            />
          </div>
        </div>
      </div>
    )
  }
}

export default App
