
const SingleTodo = ({ onClickDelete, onClickComplete, todo }) => {
    const done = (
        <>
            <span >
                {todo.done ? 'This todo is done' : 'This todo is NOT done'}
            </span>
            <span>
                <button onClick={onClickDelete(todo)}> Delete </button>
                <button onClick={onClickComplete(todo)}> {todo.done ? 'Set as done' : 'Set as not done'} </button>
            </span>
        </>
    )

    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '70%', margin: 'auto' }}>
            <span style={{ display: 'flex', justifyContent: 'start', flex: 1 }}>
                {todo.text}
            </span>
            <span style={{ display: 'flex', justifyContent: 'space-between', flex: 1 }}>
                {done}
            </span>  
        </div>
    )
}

export default SingleTodo