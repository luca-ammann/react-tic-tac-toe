import React from 'react';

function Square(props) {
    const [a, b, c] = props.winningLine;
    const position = props.position;
    if(a === position || b === position || c === position){
        return (
            <button className="square" onClick={props.onClick} style={buttonStyleWon}>
                {props.value}
            </button>
        );
    }
    else{
        return (
            <button className="square" onClick={props.onClick}>
                {props.value}
            </button>
        );
    }
}

const buttonStyleWon = {
    border: '5px'
}

export default Square;