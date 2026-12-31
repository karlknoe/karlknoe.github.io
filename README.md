# Engineering portfolio

Website of Nils Knoeringer, built with GitHub Pages and Jekyll. Everything is plain text and can be edited on github.com: open a file, press the pencil, commit. The site updates by itself after a minute or two.

| To change | Edit |
| --- | --- |
| A project page | the matching file in `_projects/` |
| Experience | `_data/experience.yml` |
| Skill map | `_data/skills.yml` |
| Email, LinkedIn, availability | `_config.yml` |
| Headline and introduction | `index.html` |

## Add a project

Copy a file in `_projects/`, give it a new name (it becomes the address), and change the block between the `---` lines. `order` sets the position in the list. For the picture on the home page, set `image` to a file in `assets/img/`, or `diagram` to the name of a drawing in `_includes/diagrams/`.

## Add a picture

Upload it to `assets/img/`, then put this line into the project text:

```
{% include figure.html src="/assets/img/my-picture.jpg" alt="What the picture shows" caption="Text under the picture" %}
```

Photos from a phone can contain the place where they were taken. Remove that information before uploading.

## Preview on your computer

```
gem install jekyll -v 3.10.0
gem install kramdown-parser-gfm
jekyll serve
```
