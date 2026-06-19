/**
 * TMDB API 호출 유틸리티
 * 클라이언트에서 /api/tmdb 프록시를 통해 데이터를 가져옴
 */

import { Movie, MovieDetail, SearchResponse, MovieListResponse, MovieVideos } from "@/app/types/tmdb";

const TMDB_API_BASE = "/api/tmdb";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

/**
 * 현재 상영 중인 영화 목록 조회
 */
export async function getNowPlayingMovies(page: number = 1): Promise<MovieListResponse> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/now_playing&page=${page}`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch now playing movies");
    return response.json();
  } catch (error) {
    console.error("❌ getNowPlayingMovies 오류:", error);
    throw error;
  }
}

/**
 * 인기 영화 목록 조회
 */
export async function getPopularMovies(page: number = 1): Promise<MovieListResponse> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/popular&page=${page}`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch popular movies");
    return response.json();
  } catch (error) {
    console.error("❌ getPopularMovies 오류:", error);
    throw error;
  }
}

/**
 * 상위 평점 영화 목록 조회
 */
export async function getTopRatedMovies(page: number = 1): Promise<MovieListResponse> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/top_rated&page=${page}`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch top rated movies");
    return response.json();
  } catch (error) {
    console.error("❌ getTopRatedMovies 오류:", error);
    throw error;
  }
}

/**
 * 영화 검색
 */
export async function searchMovies(query: string, page: number = 1): Promise<SearchResponse> {
  if (!query.trim()) {
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }

  try {
    const response = await fetch(
      `${TMDB_API_BASE}?endpoint=/search/movie&query=${encodeURIComponent(query)}&page=${page}`,
      { cache: "no-store" }, // 검색은 항상 최신 데이터
    );
    if (!response.ok) throw new Error("Failed to search movies");
    return response.json();
  } catch (error) {
    console.error("❌ searchMovies 오류:", error);
    throw error;
  }
}

/**
 * 영화 상세 정보 조회
 */
export async function getMovieDetail(movieId: number): Promise<MovieDetail> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/${movieId}`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch movie detail");
    return response.json();
  } catch (error) {
    console.error("❌ getMovieDetail 오류:", error);
    throw error;
  }
}

/**
 * 영화 비디오 (예고편, 클립 등) 조회
 */
export async function getMovieVideos(movieId: number): Promise<MovieVideos> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/${movieId}/videos`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch movie videos");
    return response.json();
  } catch (error) {
    console.error("❌ getMovieVideos 오류:", error);
    throw error;
  }
}

/**
 * 유사한 영화 추천 (보너스: 나중에 사용)
 */
export async function getSimilarMovies(movieId: number, page: number = 1): Promise<MovieListResponse> {
  try {
    const response = await fetch(`${TMDB_API_BASE}?endpoint=/movie/${movieId}/similar&page=${page}`, { cache: "force-cache" });
    if (!response.ok) throw new Error("Failed to fetch similar movies");
    return response.json();
  } catch (error) {
    console.error("❌ getSimilarMovies 오류:", error);
    throw error;
  }
}

/**
 * 포스터 이미지 URL 생성
 */
export function getPosterUrl(posterPath: string | null, size: "small" | "medium" | "large" = "medium"): string {
  if (!posterPath) {
    return "https://via.placeholder.com/500x750?text=No+Image";
  }

  const sizes: Record<string, string> = {
    small: "https://image.tmdb.org/t/p/w342",
    medium: "https://image.tmdb.org/t/p/w500",
    large: "https://image.tmdb.org/t/p/w780",
  };

  return `${sizes[size]}${posterPath}`;
}

/**
 * 배경 이미지 URL 생성
 */
export function getBackdropUrl(backdropPath: string | null): string {
  if (!backdropPath) {
    return "https://via.placeholder.com/1280x720";
  }
  return `https://image.tmdb.org/t/p/w1280${backdropPath}`;
}

/**
 * YouTube 예고편 URL 추출
 */
export function getYouTubeTrailerUrl(videos: MovieVideos): string | null {
  // 공식 예고편 (official: true, type: 'Trailer', site: 'YouTube') 우선
  const trailer = videos.results.find(v => v.type === "Trailer" && v.site === "YouTube" && v.official === true);

  if (trailer) {
    return `https://www.youtube.com/embed/${trailer.key}?autoplay=0`;
  }

  // 그 다음 공식 클립
  const clip = videos.results.find(v => v.type === "Clip" && v.site === "YouTube" && v.official === true);

  if (clip) {
    return `https://www.youtube.com/embed/${clip.key}?autoplay=0`;
  }

  // 마지막으로 첫 번째 YouTube 영상
  const youtubeVideo = videos.results.find(v => v.site === "YouTube");
  if (youtubeVideo) {
    return `https://www.youtube.com/embed/${youtubeVideo.key}?autoplay=0`;
  }

  return null;
}

/**
 * 별점을 시각적으로 표현 (0~5)
 */
export function getStarRating(voteAverage: number): number {
  return Math.round((voteAverage / 10) * 5 * 2) / 2; // 0.5 단위
}
