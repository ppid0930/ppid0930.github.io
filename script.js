// 소식이 5개를 넘으면 나머지를 접고 "Show more" 버튼을 붙임
{
  const extra = [...document.querySelectorAll('#news .rows li')].slice(5);
  if (extra.length) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'more';
    const setOpen = (open) => {
      extra.forEach((li) => { li.hidden = !open; });
      button.textContent = open ? 'Show less' : 'Show more';
      button.setAttribute('aria-expanded', open);
    };
    button.addEventListener('click', () => setOpen(extra[0].hidden));
    document.querySelector('#news').append(button);
    setOpen(false);
  }
}

// 논문 주제 필터와 연도 정렬 (주제 목록은 논문의 태그에서 자동으로 만들어짐)
{
  const list = document.querySelector('#pubs');
  if (list) {
    const papers = [...list.querySelectorAll('article')];
    const topicsOf = (paper) => [...paper.querySelectorAll('.tags li')].map((li) => li.textContent.trim());
    const topic = document.querySelector('#topic');
    const order = document.querySelector('#order');
    let newestFirst = true;

    for (const name of [...new Set(papers.flatMap(topicsOf))].sort()) topic.add(new Option(name, name));

    const update = () => {
      const direction = newestFirst ? -1 : 1;
      list.append(...[...papers].sort((a, b) => direction * (a.dataset.year - b.dataset.year)));
      papers.forEach((paper) => { paper.hidden = topic.value !== '' && !topicsOf(paper).includes(topic.value); });
      order.textContent = newestFirst ? 'Newest first' : 'Oldest first';
    };
    topic.addEventListener('change', update);
    order.addEventListener('click', () => { newestFirst = !newestFirst; update(); });
    document.querySelector('.controls').hidden = false;
    update();
  }
}
