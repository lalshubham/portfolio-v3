import useWindowWidth from './useWindowWidth';

const getNumberOfColumns = (screenWidth) => {
    if (screenWidth <= 669) return 1;
    if (screenWidth <= 999) return 2;
    if (screenWidth <= 1200) return 3;
    if (screenWidth <= 1488) return 2;
    return 3;
};

const useRearrangedImg = (images) => {
    const screenWidth = useWindowWidth();
    if (!images?.length) return [];

    const numColumns = getNumberOfColumns(screenWidth);
    const photoChunks = [];
    for (let i = 0; i < images.length; i += numColumns) {
        photoChunks.push(images.slice(i, i + numColumns));
    }

    const transposedPhotos = photoChunks[0].map((_, i) => photoChunks.map(row => row[i]));
    return [].concat(...transposedPhotos);
};

export default useRearrangedImg;