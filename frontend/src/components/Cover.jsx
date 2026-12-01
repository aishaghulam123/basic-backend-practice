// article ki image "cover" ki tarah; image na ho to title ke hisaab se rangeen cover
// small = chhoti cover (wishlist/cart), usmein sirf pehla harf
export default function Cover({ image, title = "", author, small }) {
  if (image) {
    return (
      <div className="cover">
        <img src={image} alt="" />
      </div>
    );
  }

  // title se hamesha ek hi rang chunna (0 se 3)
  const tone = [...title].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4;

  return (
    <div className={`cover cover-empty tone-${tone} ${small ? "cover-sm" : ""}`} aria-hidden="true">
      {small ? (
        <span className="cover-letter">{title[0]}</span>
      ) : (
        <>
          <span className="cover-title">{title}</span>
          {author && <span className="cover-author">{author}</span>}
        </>
      )}
    </div>
  );
}
