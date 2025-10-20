type ToolDisplayProps = {
    currentTool: string;
};

function ToolDisplay({ currentTool }: ToolDisplayProps) {
    return <h2>{currentTool}</h2>;
}

export default ToolDisplay;