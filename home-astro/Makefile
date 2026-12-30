### home-astro: build & release hliu.ca (successor to home-ng)

.PHONY : clean
clean:
	rm -rfv ./docs

git_describe := $(shell git describe --tags --always --dirty)
build_time := $(shell date -u +%FT%TZ)
export ASTRO_TELEMETRY_DISABLED := 1
export BUILD_VERSION := $(or $(BUILD_VERSION),$(git_describe))
export BUILD_AT := $(build_time)
npm_cmd := $(if $(filter true,$(CI)),npm ci,npm install)

### build application
.PHONY : build
build: clean
	echo "version is $(BUILD_VERSION)"
	echo "built at $(BUILD_AT)"
	$(npm_cmd)
	npm run build

TARGET_FOLDER := /tmp/hongkailiu.github.io-local

### checking diff before release
.PHONY : pre-release
pre-release: build
	echo "TARGET_FOLDER: $(TARGET_FOLDER)"
	rm -rfv "$(TARGET_FOLDER)"
	git clone git@github.com:hongkailiu/hongkailiu.github.io.git "$(TARGET_FOLDER)"
	rm -rfv "$(TARGET_FOLDER)"/*
	cp -rv ./docs/* "$(TARGET_FOLDER)"
	git -C "$(TARGET_FOLDER)" checkout README.md
	git -C "$(TARGET_FOLDER)" checkout CNAME
	git -C "$(TARGET_FOLDER)" checkout Makefile
	git -C "$(TARGET_FOLDER)" checkout version.json
	git -C "$(TARGET_FOLDER)" checkout .travis.yml
	git -C "$(TARGET_FOLDER)" add .
	git -C "$(TARGET_FOLDER)" status -s
	test -n "$$(git -C "$(TARGET_FOLDER)" status -s)"
	git -C "$(TARGET_FOLDER)" commit -m "$$(git log --oneline -1)"
	make -C "$(TARGET_FOLDER)" generate-version
	git -C "$(TARGET_FOLDER)" --no-pager diff
	git -C "$(TARGET_FOLDER)" add .
	git -C "$(TARGET_FOLDER)" status
	git -C "$(TARGET_FOLDER)" commit -m "Update version.json"
	git -C "$(TARGET_FOLDER)" --no-pager log -3

### release
.PHONY : release
release:
	git -C "$(TARGET_FOLDER)" push

.PHONY : smoke
smoke: build
	@echo "--- frozen asset paths:" && cd docs/assets && md5 -r $$(find . -type f) | sort | head
	@echo "--- no plaintext email:" && ! grep -ri 'liuhkai@gmail' docs/
	@echo "--- stray hexes outside tokens:" && (grep -rnoE '#[0-9a-fA-F]{3,8}\b' src/ | grep -v 'styles/global.css' || true)
	@echo "--- locales:" && test -f docs/zh/index.html && grep -q '主页' docs/zh/index.html && test -f docs/zh/contact/index.html
	@echo "--- segmented control:" && grep -q 'aria-current="page"' docs/en/index.html

PREVIEW_PORT ?= 4321
PREVIEW_PID := /tmp/home-astro-preview.pid

### local preview of the built site (docs/)
.PHONY : serve
serve: build
	@if [ -f $(PREVIEW_PID) ] && kill -0 $$(cat $(PREVIEW_PID)) 2>/dev/null; then \
		echo "already serving on http://127.0.0.1:$(PREVIEW_PORT)/ (pid $$(cat $(PREVIEW_PID)))"; \
	else \
		nohup npx astro preview --port $(PREVIEW_PORT) --host 127.0.0.1 > /tmp/home-astro-preview.log 2>&1 & echo $$! > $(PREVIEW_PID); \
		sleep 2; \
		echo "serving docs/ at http://127.0.0.1:$(PREVIEW_PORT)/ (pid $$(cat $(PREVIEW_PID)))"; \
		echo "stop with: make serve-stop"; \
	fi

.PHONY : serve-status
serve-status:
	@if [ -f $(PREVIEW_PID) ] && kill -0 $$(cat $(PREVIEW_PID)) 2>/dev/null; then \
		echo "running on http://127.0.0.1:$(PREVIEW_PORT)/ (pid $$(cat $(PREVIEW_PID)))"; \
	else \
		echo "not running"; \
	fi

.PHONY : serve-stop
serve-stop:
	@if [ -f $(PREVIEW_PID) ]; then \
		if kill -0 $$(cat $(PREVIEW_PID)) 2>/dev/null; then kill $$(cat $(PREVIEW_PID)) && echo "stopped pid $$(cat $(PREVIEW_PID))"; else echo "stale pid file, removing"; fi; \
		rm -f $(PREVIEW_PID); \
	else \
		pkill -f "astro preview" && echo "stopped any astro preview processes" || echo "not running"; \
	fi
