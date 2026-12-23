---
title: "왓챠피디아 to Letterboxd"
date: "2026. 12. 23"
tags: "dev, webapp, watchapedia, letterboxd"
slug: "watcha-2-letterboxd"
imgUrl: "https://p4azsceyqhpy2nnp.public.blob.vercel-storage.com/dbb740d50ef8a0f5f6efc72bbdaad99e.jpg"
series: ""
seriesOrder: ""
---
<br>
힙스터라면 레터박스 계정쯤은 있어야 한다고... 아무튼 레터박스 계정은 만들어 놓고 별점 매길 엄두도 못 내고 있다가 그냥 스크립트 짜서 별점 리스트부터 CSV로 뽑아볼까? 했다.<br>
왓챠피디아에 로그인한 상태에서 내가 평가한 영화 페이지를 스크랩핑해서 제목, 별점, 코멘트 등의 필드를 매핑하여 레터박스 스키마로 변환하는 로직.<br>
영화 제목 매칭이 까다로울 것 같았는데, 다른 비슷한 프로젝트들이 TMDB API 사용한 것을 보고 나도 해당 API로 원제/개봉 연도를 붙여 영화 제목 매칭 정확도를 높였다. 그리고 그렇게 뽑은 최종 CSV를 레터박스 import 페이지에 업로드하면 된다. 1100여 개의 별점이 잘 옮겨졌다.<br><br>

<img src="https://p4azsceyqhpy2nnp.public.blob.vercel-storage.com/Screenshot%202026-12-23%20at%2015.34.37.png" width="1200" />

<br><br>
같은 방식으로 보고싶어요 목록도 뽑아서 레터박스의 Watchlist에 업로드했다.<br>

그리고 그걸 웹앱으로 감싸서 내놨는데요.<br>

<a href="https://watcha2letter.yoonjang.me/" target="_blank" rel="noopener noreferrer">
<img src="https://p4azsceyqhpy2nnp.public.blob.vercel-storage.com/Screenshot%202026-12-23%20at%2015.54.47.png" width="500" alt="왓챠투레터 화면"/>
</a>

<br>
나 외 테스트는 파트너 1인밖에 못 해봤지만 잘 되긴 했음. API 호출이 몰릴 때를 대비한 로직도 추가해 뒀는데 관련해서는 테스트를 못해봤기에...<br>
이참에 레터박스에서 전 세계 씨네필들과 자웅을 겨뤄보고 싶은 왓챠피디아 해비 유저분들이 써봐 주시길!<br><br>
 
로그인한 사용자 본인이 자기 데이터를 옮기는 방식이며 계정 정보는 절대 수집하지 않음! 이상 왓챠피디아 별점을 레터박스드(Letterboxd)로 옮기는 웹 도구였어요.<br><br><br>