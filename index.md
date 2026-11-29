---
layout: default
title: Safal Thapaliya
lang: en
permalink: /
---

<div class="homepage" markdown="1">

<section class="section section-hero" markdown="1">

<div class="hero">
  <img src="/assets/img/profile.webp" alt="Safal Thapaliya" class="hero-avatar">
  <div class="hero-body">
    <h1 class="hero-name">Safal Thapaliya</h1>
    <p class="hero-tagline">PhD student, UConn <br> LLMs, GNNs, AI for healthcare.</p>
    <div class="hero-links">
      <a href="mailto:safal.thapaliya[at]uconn.edu">safal.thapaliya[at]uconn.edu</a> · <a href="https://scholar.google.com/citations?user=0yl8rVYAAAAJ">scholar</a> · <a href="https://www.linkedin.com/in/thapaliya19/">linkedIn</a> · <a href="https://github.com/thapaliya19">github</a>
    </div>
  </div>
</div>

</section>

<section class="section" markdown="1">

## bio

I'm a second-year PhD student in [Computer Science and Engineering](https://computing.engineering.uconn.edu/) at the [University of Connecticut](https://uconn.edu/), advised by [Prof. Chuxu Zhang](https://chuxuzhang.github.io/). Previously, I worked as a research assistant at [NAAMII](https://naamii.org.np/) in Nepal under [Dr. Bishesh Khanal](https://bishesh.github.io/). I earned my B.E. in Computer Engineering from [IOE, Pulchowk Campus](https://pcampus.edu.np/), Nepal.

I love to play football ⚽ and watch any sports that I find interesting. (Lately, I am into Power Slap 🫲.)

</section>

<section class="section" markdown="1">

## research interests

I study how pretrained language and vision-language models can adapt to new tasks when little or no labeled data is available. At UConn, my current work focuses on LLM agents and how they decide which lessons from past experience apply to a new task. I’ve also used LLMs to generate training labels and improve node descriptions for graph learning. My interest in this problem began at NAAMII in Nepal, where I studied how vision-language models transfer to medical imaging. My long-term goal is to make pretrained models useful to people with limited access to expert annotation and computing resources.

</section>

<section class="section" markdown="1">

## news

<div class="timeline" role="region" aria-label="News and milestones" tabindex="0">
{% for entry in site.data.timeline %}
<div class="tl-year">{{ entry.year }}</div>
<div class="tl-body">{{ entry.body | markdownify | remove: '<p>' | remove: '</p>' }}</div>
{% endfor %}
</div>

</section>

<section class="section" markdown="1">

## publications

<p class="pub-note">* indicates equal contribution</p>

<div class="pub-list">
{% for pub in site.data.publications %}
<div class="pub-entry">
  {% if pub.image %}<a class="pub-image-link" href="{{ pub.link }}" aria-label="{{ pub.title | escape }}">
    <img class="pub-image" src="{{ pub.image | relative_url }}" alt="{{ pub.image_alt | escape }}" loading="lazy" width="240" height="150">
  </a>{% endif %}
  <div class="pub-details">
  <div class="pub-line">
    <a class="pub-title" href="{{ pub.link }}">{{ pub.title }}</a>
    <span class="pub-venue">{{ pub.venue }} {{ pub.year }}{% if pub.note %} ({{ pub.note }}){% endif %}</span>
    {% if pub.pdf %}<a class="pub-link" href="{{ pub.pdf }}">[pdf]</a>{% endif %}
    {% if pub.code %}<a class="pub-link" href="{{ pub.code }}">[code]</a>{% endif %}
  </div>
  <div class="pub-authors">{{ pub.authors | markdownify }}</div>
  </div>
</div>
{% endfor %}
</div>

For a complete list of publications, see my [Google Scholar](https://scholar.google.com/citations?user=0yl8rVYAAAAJ).

</section>

</div>
