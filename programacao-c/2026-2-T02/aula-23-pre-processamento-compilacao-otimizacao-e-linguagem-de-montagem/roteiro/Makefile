TEMA ?= ../../../../theme

roteiro.pdf: roteiro.tex referencias.bib codigo/*.c codigo/*.S saidas/*.txt
	TEXINPUTS=$(TEMA)//: latexmk -pdf -interaction=nonstopmode roteiro.tex

saidas:
	./gera_saidas.sh

limpa:
	latexmk -C roteiro.tex

.PHONY: saidas limpa
