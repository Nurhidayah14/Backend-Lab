import { Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ArticlesService {
  constructor(private prisma: PrismaService) {}

  async create(createArticleDto: CreateArticleDto) {
    return this.prisma.article.create({ data: createArticleDto });
  }

  async findAll() {
    return this.prisma.article.findMany({
      where: { published: true },
      include: {
        author: true, // Menampilkan penulis di daftar artikel
      },
    });
  }

  async findDrafts() {
    return this.prisma.article.findMany({ where: { published: false } });
  }

  async findOne(id: number) {
    return this.prisma.article.findUnique({
      where: { id },
      include: {
        author: true, // Menampilkan penulis di detail artikel
      },
    });
  }

  // ✅ PASTIKAN FUNGSI INI ADA
  async update(id: number, updateArticleDto: UpdateArticleDto) {
    return this.prisma.article.update({
      where: { id },
      data: updateArticleDto,
    });
  }

  // ✅ PASTIKAN FUNGSI INI ADA
  async remove(id: number) {
    return this.prisma.article.delete({
      where: { id },
    });
  }
}