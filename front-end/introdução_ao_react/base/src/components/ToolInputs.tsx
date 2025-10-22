type ToolInputsProps = {
    onAdition: (event: React.ChangeEvent<HTMLInputElement>) => void;
    addingTool: string;
    onAddingClick: () => void;
}

function ToolInputs({ onAdition, addingTool, onAddingClick }: ToolInputsProps) {
    return (
        <div>
            <input
                type='text'
                placeholder='New Tool'
                value={addingTool}
                onChange={onAdition}
            />
            <button onClick={onAddingClick}>
                Add
            </button>
        </div>
    )
}

export default ToolInputs;