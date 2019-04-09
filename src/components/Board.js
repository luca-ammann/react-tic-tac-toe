import React, { Component } from 'react';
import Square from '../layouts/Square';

class Board extends Component {
    renderSquare = (i) => {
        console.log(this.props.winningLine, this.props.squares[i]);
        return (
          <Square key={i}
              value={this.props.squares[i]}
              onClick={() => { this.props.onClick(i); }}
              winningLine={this.props.winningLine}
              position={i}
          />
        );
    }

    showSquares = () => {
        let rows = []
        for(let i = 0; i < 3; i++){
            let row = []
            for(let j = i * 3; j < (i * 3) + 3; j++){
                row.push(this.renderSquare(j));
            }
            rows.push(<div key={i} className="board-row">{row}</div>);
        }
        return rows;
    }

    render() {
        return (
            <div>
                {this.showSquares()}
            </div>
        );
    }
}

export default Board;