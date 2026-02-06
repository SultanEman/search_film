import PropTypes from "prop-types";

TextExpander.propTypes = {
  collapseNumWords: PropTypes.number,
  expandButtonText: PropTypes.string,
  collapseButtonText: PropTypes.string,
  buttonColor: PropTypes.string,
  className: PropTypes.string,
  buttonInline: PropTypes.bool,
  children: PropTypes.string,
};

export default function TextExpander({
  collapseNumWords = 0,
  expandButtonText = "Show more",
  collapseButtonText = "Show less",
  buttonColor = "#ccc",
  className,
  buttonInline = false,
  children,
}) {
  function handleCollapse() {
    const totalWords = children.split(" ");
    const wordsNumToShow = totalWords.length - collapseNumWords;
    console.log(wordsNumToShow);
    const wordsToShow = totalWords.slice(0, wordsNumToShow);
    return `${wordsToShow.join(" ")}`;
  }

  return (
    <>
      {collapseNumWords ? (
        className ? (
          <div className={className}>
            {handleCollapse()}...
            <Button
              expandButtonText={expandButtonText}
              className={buttonInline ? "btn-inline" : "btn"}
              buttonColor={buttonColor}
              collapseButtonText={collapseButtonText}
            ></Button>
          </div>
        ) : (
          { handleCollapse }
        )
      ) : className ? (
        <div className={className}>{children}</div>
      ) : (
        children
      )}
    </>
  );
}

function Button({
  expandButtonText,
  collapseButtonText,
  className,
  buttonColor,
  expanded,
}) {
  return (
    <button className={className} style={{ backgroundColor: buttonColor }}>
      {expanded ? collapseButtonText : expandButtonText}
    </button>
  );
}
