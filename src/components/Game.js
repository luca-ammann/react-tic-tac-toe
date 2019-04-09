import React, { Component } from 'react';
import calculateWinner from '../helper-functions/calculateWinner';
import Board from './Board';

class Game extends Component {
    constructor(props){
        super(props);
        this.state = {
            history: [
                {
                    squares: Array(9).fill(null)
                }
            ],
            xIsNext: true,
            stepNumber: 0,
            winningLine: null
        };
    }

    handleClick(i){
        const history = this.state.history.slice(0, this.state.stepNumber + 1);
        const currentHistory = history[history.length - 1];
        const currentSquares = currentHistory.squares.slice();
        if(calculateWinner(currentSquares) || currentSquares[i]){
            return;
        }
        currentSquares[i] = this.state.xIsNext ? "X" : "O";
        this.setState({
            history: history.concat(
                {
                    squares: currentSquares
                }
            ),
            xIsNext: !this.state.xIsNext,
            stepNumber: history.length
        });
    }

    jumpToHistory(move){
        this.setState({
            stepNumber: move,
            xIsNext: (move % 2) === 0
        });
    }

    render() {
        const history = this.state.history;
        const current = history[this.state.stepNumber];
        const winner = calculateWinner(current.squares);

        const moves = history.map((step, move) => {
            const desc = move ? "Go to move #" + move : "Go to game start";
            return (
                <li key={move}>
                    {this.state.stepNumber === move ? <button style={buttonStyleSelected} onClick={() => this.jumpToHistory(move)}>{desc}</button> : <button style={buttonStyleNotSelected} onClick={() => this.jumpToHistory(move)}>{desc}</button>}
                </li>
            );
        });

        let status;
        if(winner){
            const [a, b, c, squareThatWon] = winner;
            status = "Winner: " + squareThatWon;
            this.state.winningLine = [a, b, c];
        }
        else{
            if(current.squares.filter(square => square === null).length === 0){
                status = "No one won this game";
            }
            else{
                status = `Next player: ${this.state.xIsNext ? "X" : "O"}`;
            }
        }

      return (
        <div className="game">
          <div className="game-board">
            <Board winningLine={this.state.winningLine} squares={current.squares} onClick={(i) => this.handleClick(i)} />
          </div>
          <div className="game-info">
            <div>{status}</div>
            <ol>{moves}</ol>
          </div>
        </div>
      );
    }
}

const buttonStyleSelected = {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    padding: '5px',
    fontFamily: '',
    outline: 'none'
}

const buttonStyleNotSelected = {
    backgroundColor: '#fff',
    color: '#000',
    border: 'none',
    padding: '5px',
    fontFamily: '',
    outline: 'none'
}

export default Game;