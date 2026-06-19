/**
 * TMDB API 프록시
 * - API 키 노출 방지 (서버 사이드에서만 처리)
 * - 한글화 (language=ko-KR, region=KR)
 * - Next.js 캐싱 (1시간마다 갱신)
 */

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // 클라이언트에서 보낸 파라미터
  const endpoint = searchParams.get("endpoint");
  const query = searchParams.get("query");
  const page = searchParams.get("page") || "1";
  const movieId = searchParams.get("movieId");

  const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  if (!apiKey) {
    return Response.json({ error: "API 키가 설정되지 않았습니다." }, { status: 500 });
  }

  if (!endpoint) {
    return Response.json({ error: "endpoint 파라미터가 필수입니다." }, { status: 400 });
  }

  try {
    // TMDB API URL 구성
    let url = `https://api.themoviedb.org/3${endpoint}`;
    url += `?api_key=${apiKey}`;
    url += `&language=ko-KR&region=KR`;

    // 검색 쿼리 추가
    if (query) {
      url += `&query=${encodeURIComponent(query)}`;
    }

    // 페이지 추가
    if (page) {
      url += `&page=${page}`;
    }

    // 영화 ID 추가 (상세 정보 조회 시)
    if (movieId) {
      url += `&movie_id=${movieId}`;
    }

    console.log("📡 TMDB API 호출:", url);

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 3600 }, // 1시간마다 캐시 갱신
    });

    if (!response.ok) {
      throw new Error(`TMDB API 오류: ${response.status}`);
    }

    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    console.error("❌ API 오류:", error);
    return Response.json({ error: "데이터를 불러올 수 없습니다." }, { status: 500 });
  }
}
