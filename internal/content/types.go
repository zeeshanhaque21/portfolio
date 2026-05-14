package content

// Site is the full payload returned by GET /api/v1/site.
type Site struct {
	Meta          Meta           `json:"meta"`
	Hero          Hero           `json:"hero"`
	Roles         []Role         `json:"roles"`
	Projects      []Project      `json:"projects"`
	Reading       []ReadingItem  `json:"reading"`
	Publications  []Publication  `json:"publications"`
	Notes         []Note         `json:"notes"`
	Musings       []Musing       `json:"musings"`
	Contact       Contact        `json:"contact"`
	Links         []NavLink      `json:"links,omitempty"`
}

type Meta struct {
	Title       string `json:"title"`
	Description string `json:"description"`
}

type Hero struct {
	Name        string   `json:"name"`
	Pills       []string `json:"pills"`
	Subtitle    string   `json:"subtitle"`
	Body        []string `json:"body"`
	Portrait    string   `json:"portrait"`
	Banner      string   `json:"banner"`
	BannerAlt   string   `json:"bannerAlt"`
	BannerCapL  string   `json:"bannerCaptionLeft"`
	BannerCapR  string   `json:"bannerCaptionRight"`
	Currently   []string `json:"currently"`
	PastLives   string   `json:"pastLives"`
	Languages   string   `json:"languages"`
}

type Role struct {
	Year  string   `json:"year"`
	Co    string   `json:"co"`
	Role  string   `json:"role"`
	Where string   `json:"where"`
	Notes []string `json:"notes"`
	Stack []string `json:"stack"`
}

type Project struct {
	ID    string   `json:"id"`
	Title string   `json:"title"`
	Where string   `json:"where"`
	Year  string   `json:"year"`
	Blurb string   `json:"blurb"`
	Tags  []string `json:"tags"`
	Mark  string   `json:"mark"`
}

type ReadingSaved struct {
	T string `json:"t"`
	K string `json:"k"`
}

type ReadingItem struct {
	Name  string          `json:"name"`
	Host  string          `json:"host"`
	URL   string          `json:"url"`
	Why   string          `json:"why"`
	Visit string          `json:"visit"`
	Saved []ReadingSaved `json:"saved"`
}

type Publication struct {
	Title string `json:"title"`
	Venue string `json:"venue"`
	Year  int    `json:"year"`
}

type Note struct {
	T string `json:"t"`
	K string `json:"k"`
}

type Musing struct {
	Title   string   `json:"title"`
	Blurb   string   `json:"blurb"`
	Status  string   `json:"status"`
	ReadMin int      `json:"readMin"`
	Tags    []string `json:"tags"`
	URL     string   `json:"url"`
}

type Contact struct {
	Intro     string `json:"intro"`
	Email     string `json:"email"`
	LinkedIn  string `json:"linkedin"`
	Location  string `json:"location"`
	Timezone  string `json:"timezone"`
	FooterL   string `json:"footerLeft"`
	FooterR   string `json:"footerRight"`
}

// NavLink is optional quick links (header/footer); edit content/links.json.
type NavLink struct {
	Label string `json:"label"`
	Href  string `json:"href"`
}

// ArticleFrontmatter is JSON between --- lines in content/articles/*.md.
type ArticleFrontmatter struct {
	Title   string `json:"title"`
	Slug    string `json:"slug"`
	Date    string `json:"date"`
	Excerpt string `json:"excerpt"`
	Draft   bool   `json:"draft"`
}

// ArticleSummary is returned from GET /api/v1/articles.
type ArticleSummary struct {
	Title   string `json:"title"`
	Slug    string `json:"slug"`
	Date    string `json:"date,omitempty"`
	Excerpt string `json:"excerpt,omitempty"`
	Draft   bool   `json:"draft"`
}

// ArticleDetail is returned from GET /api/v1/articles/{slug}.
type ArticleDetail struct {
	ArticleSummary
	Format string `json:"format"` // "md"
	Body   string `json:"body"`
}
