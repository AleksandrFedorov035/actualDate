const Popular = ({ children }) => (
    <div style={{ border: '3px solid lightblue', padding: '10px', borderRadius: '5px' }}>
        {children}
    </div>
);

const New = ({ children }) => (
    <div style={{ border: '3px solid lightgreen', padding: '10px', borderRadius: '5px' }}>
        {children}
    </div>
);

const withColor = (WrappedComponent) => {
    return (props) => {
        const date = new Date(props.date);
        const now = new Date();
        const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

        if (diffInDays < 7) {
            return <New><WrappedComponent {...props} /></New>;
        } else {
            return <Popular><WrappedComponent {...props} /></Popular>;
        }
    };
};

export default withColor;
